/**
 * VisualGenerationService
 *
 * Generates concept-level educational visuals from material content.
 * Cache-first: checks localStorage before calling the API.
 * Graceful failure: returns null if generation fails — lesson is unaffected.
 */

import { GeneratedVisual } from '../types';

const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const CACHE_KEY_PREFIX = 'river_visual_';
const MAX_CACHE_ENTRIES = 50;

class VisualGenerationService {
  /**
   * Generate or retrieve a concept visual.
   * Returns null if generation fails — the lesson must always continue.
   */
  public async getConceptVisual(params: {
    materialId: string;
    conceptId: string;
    conceptLabel: string;
    sourceExcerpt?: string;
    subject?: string;
    visualType?: 'diagram' | 'process' | 'comparison' | 'timeline' | 'math';
  }): Promise<GeneratedVisual | null> {
    const cacheKey = this.buildCacheKey(params.materialId, params.conceptId, params.visualType || 'diagram');

    // 1. Check cache first
    const cached = this.getFromCache(cacheKey);
    if (cached) {
      return cached;
    }

    // 2. Call API
    try {
      const response = await fetch('/api/visual/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          materialId: params.materialId,
          conceptId: params.conceptId,
          conceptLabel: params.conceptLabel,
          sourceExcerpt: params.sourceExcerpt,
          subject: params.subject,
          visualType: params.visualType || 'diagram',
        }),
      });

      if (!response.ok) {
        return null;
      }

      const data = await response.json();

      if (!data || data.success === false) {
        return null;
      }

      if (data.imageUrl || data.imageData) {
        const visual: GeneratedVisual = {
          cacheKey,
          imageUrl: data.imageUrl,
          imageData: data.imageData,
          mimeType: data.mimeType || 'image/png',
          model: data.model || 'gemini-3.1-flash-image',
          prompt: data.prompt,
          generatedAt: data.generatedAt || Date.now(),
          failed: false,
        };

        this.saveToCache(cacheKey, visual);
        return visual;
      }

      return null;
    } catch {
      return null;
    }
  }

  private buildCacheKey(materialId: string, conceptId: string, visualType: string): string {
    return `${CACHE_KEY_PREFIX}${materialId}_${conceptId}_${visualType}`;
  }

  private getFromCache(cacheKey: string): (GeneratedVisual & { visualData?: any }) | null {
    try {
      const raw = localStorage.getItem(cacheKey);
      if (!raw) return null;
      const MOJIBAKE_PATTERN = /(?:\u00C3[\u0020-\u00BF\u0080-\u009F]|\u00C4[\u0080-\u00BF]|\u00E1\u00BB[\u0080-\u00BF]|\u00E1\u00BA[\u0080-\u00BF]|\u00E2\u20AC[\u0080-\u00BF]|\u00EF\u00BF\u00BD|\uFFFD)/;
      if (MOJIBAKE_PATTERN.test(raw)) {
        localStorage.removeItem(cacheKey);
        return null;
      }
      const data = JSON.parse(raw);
      if (Date.now() - data.generatedAt > CACHE_TTL_MS) {
        localStorage.removeItem(cacheKey);
        return null;
      }
      return data;
    } catch {
      return null;
    }
  }

  private saveToCache(cacheKey: string, visual: GeneratedVisual & { visualData?: any }): void {
    try {
      localStorage.setItem(cacheKey, JSON.stringify(visual));
      this.pruneOldCacheEntries();
    } catch {
      // Storage full — non-fatal
    }
  }

  private pruneOldCacheEntries(): void {
    try {
      const visualKeys = Object.keys(localStorage).filter(k => k.startsWith(CACHE_KEY_PREFIX));
      if (visualKeys.length > MAX_CACHE_ENTRIES) {
        const toRemove = visualKeys.slice(0, visualKeys.length - MAX_CACHE_ENTRIES);
        toRemove.forEach(k => localStorage.removeItem(k));
      }
    } catch {
      // Non-fatal
    }
  }

  /**
   * Determine whether a visual would help comprehension for this content.
   * Returns the recommended visual type or null if no visual is needed.
   */
  public shouldGenerateVisual(params: {
    subject: string;
    conceptLabel: string;
    hasMath?: boolean;
    isADHD?: boolean;
    isDyscalculia?: boolean;
  }): 'diagram' | 'process' | 'comparison' | 'timeline' | 'math' | null {
    const { subject, hasMath, isADHD, isDyscalculia } = params;

    if (isDyscalculia && hasMath) return 'math';
    if (['sinh học', 'vật lý', 'hóa học'].includes(subject.toLowerCase())) return 'diagram';
    if (subject.toLowerCase() === 'toán' && hasMath) return 'math';
    if (['ngữ văn', 'văn học'].includes(subject.toLowerCase())) return null;
    if (isADHD) return 'diagram';
    return null;
  }
}

export const visualGenerationService = new VisualGenerationService();
