import { SupportProfile, SupportIntensity, RepresentationType, InferredLearningSignal, RepresentationAnalytics, InterruptedSession, LearnerContext } from '../types';

export const DEFAULT_SUPPORT_PROFILE: SupportProfile = {
  attentionSupport: 'gentle',
  readingSupport: 'gentle',
  numericSupport: 'gentle',
  sensorySupport: 'off',
  languageSupport: 'off',
  taskInitiationSupport: 'gentle',
  agencySupport: 'strong',
  audioSupport: 'off',
  reducedMotion: false,
  calmDensity: false,
  fontFamily: 'default',
  fontSize: 'standard',
  lineHeight: 'spacious',
  readingRuler: false,
  activePreset: 'custom'
};

export const SUPPORT_PRESETS: Record<string, { label: string; description: string; profile: Partial<SupportProfile> }> = {
  calm_chunks: {
    label: 'Đơn giản & Dễ theo dõi',
    description: 'Chia nhỏ nội dung, giao diện thoáng, nhịp độ êm dịu và ngôn ngữ trực diện.',
    profile: {
      attentionSupport: 'strong',
      readingSupport: 'strong',
      sensorySupport: 'gentle',
      taskInitiationSupport: 'strong',
      calmDensity: true,
      reducedMotion: true,
      lineHeight: 'relaxed',
      activePreset: 'calm_chunks'
    }
  },
  visual_first: {
    label: 'Ưu tiên trực quan & Sơ đồ',
    description: 'Chuyển đổi số liệu và văn bản dài thành sơ đồ, hình minh họa và ví dụ thực tế.',
    profile: {
      attentionSupport: 'gentle',
      readingSupport: 'gentle',
      numericSupport: 'strong',
      taskInitiationSupport: 'gentle',
      activePreset: 'visual_first'
    }
  },
  direct_step: {
    label: 'Từng bước & Tường minh',
    description: 'Hướng dẫn cụ thể, giải thích nghĩa đen trước hình tượng, hạn chế từ ngữ mơ hồ.',
    profile: {
      attentionSupport: 'strong',
      languageSupport: 'strong',
      agencySupport: 'strong',
      numericSupport: 'strong',
      activePreset: 'direct_step'
    }
  }
};

const STORAGE_KEYS = {
  PROFILE: 'river_adaptive_support_profile',
  ANALYTICS: 'river_representation_analytics',
  SIGNALS: 'river_inferred_learning_signals',
  INTERRUPTED: 'river_interrupted_session',
  LEARNING_AIDS: 'river_user_learning_aids'
};

const MOJIBAKE_PATTERN = /(?:\u00C3[\u0020-\u00BF\u0080-\u009F]|\u00C4[\u0080-\u00BF]|\u00E1\u00BB[\u0080-\u00BF]|\u00E1\u00BA[\u0080-\u00BF]|\u00E2\u20AC[\u0080-\u00BF]|\u00EF\u00BF\u00BD|\uFFFD)/;

class AdaptiveLearningEngine {
  private supportProfile: SupportProfile = DEFAULT_SUPPORT_PROFILE;
  private inferredSignals: InferredLearningSignal[] = [];
  private analyticsHistory: RepresentationAnalytics[] = [];
  private listeners: Array<() => void> = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const savedProfile = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (savedProfile) {
        if (MOJIBAKE_PATTERN.test(savedProfile)) {
          localStorage.removeItem(STORAGE_KEYS.PROFILE);
        } else {
          this.supportProfile = { ...DEFAULT_SUPPORT_PROFILE, ...JSON.parse(savedProfile) };
        }
      }

      const savedSignals = localStorage.getItem(STORAGE_KEYS.SIGNALS);
      if (savedSignals) {
        if (MOJIBAKE_PATTERN.test(savedSignals)) {
          localStorage.removeItem(STORAGE_KEYS.SIGNALS);
          this.inferredSignals = [];
        } else {
          this.inferredSignals = JSON.parse(savedSignals);
        }
      } else {
        // Seed helpful sample neutral insight if none
        this.inferredSignals = [
          {
            id: 'sig-init-1',
            conceptId: 'percentage-shopping',
            conceptTitle: 'Phần trăm trong đời sống',
            insight: 'Bạn hoàn thành bài tốt hơn khi xem phân tách từng bước và ví dụ thực tế.',
            preferredRepresentation: 'visualMath',
            confidence: 0.85,
            createdAt: Date.now() - 86400000
          }
        ];
      }

      const savedAnalytics = localStorage.getItem(STORAGE_KEYS.ANALYTICS);
      if (savedAnalytics) {
        if (MOJIBAKE_PATTERN.test(savedAnalytics)) {
          localStorage.removeItem(STORAGE_KEYS.ANALYTICS);
        } else {
          this.analyticsHistory = JSON.parse(savedAnalytics);
        }
      }
    } catch (e) {
      console.warn('Error loading adaptive learning preferences from storage:', e);
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(this.supportProfile));
      localStorage.setItem(STORAGE_KEYS.SIGNALS, JSON.stringify(this.inferredSignals));
      localStorage.setItem(STORAGE_KEYS.ANALYTICS, JSON.stringify(this.analyticsHistory));
    } catch (e) {
      console.warn('Error saving adaptive preferences:', e);
    }
    this.notify();
  }

  public subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(fn => fn());
  }

  // --- Profile Management ---
  public getProfile(): SupportProfile {
    return { ...this.supportProfile };
  }

  public updateProfile(updates: Partial<SupportProfile>) {
    this.supportProfile = {
      ...this.supportProfile,
      ...updates,
      activePreset: updates.activePreset || (updates.activePreset === undefined ? 'custom' : updates.activePreset)
    };
    this.saveToStorage();
  }

  public setSupportIntensity(key: keyof SupportProfile, value: SupportIntensity | boolean | string) {
    (this.supportProfile as any)[key] = value;
    this.supportProfile.activePreset = 'custom';
    this.saveToStorage();
  }

  public applyPreset(presetKey: string) {
    const preset = SUPPORT_PRESETS[presetKey];
    if (preset) {
      this.supportProfile = {
        ...this.supportProfile,
        ...preset.profile
      };
      this.saveToStorage();
    }
  }

  /**
   * Returns a clean, normalized learner context combining the active SupportProfile
   * and user profile attributes (interests, age, energy, etc.)
   */
  public getNormalizedLearnerContext(userProfile?: any): LearnerContext {
    // 1. Resolve support profile - use active service profile as primary source of truth,
    // or overlay user profile's preferences.supportProfile if provided
    const sp = userProfile?.preferences?.supportProfile || userProfile?.supportProfile || this.supportProfile;

    // 2. Resolve interests, age, learning styles
    const interests = userProfile?.preferences?.interests || userProfile?.interests || [];
    const ageRange = userProfile?.preferences?.ageRange || userProfile?.ageRange || '13 - 15';
    const learningStyles = userProfile?.preferences?.learningStyles || userProfile?.learningStyles || [];
    const preferredLearningStyle = learningStyles[0] || undefined;

    // 3. Resolve check-in or session signals from storage if any
    let currentEnergy: 'low' | 'medium' | 'high' | undefined = undefined;
    let preferredSessionLength: number | undefined = undefined;
    try {
      const checkinRaw = localStorage.getItem('river_last_checkin');
      if (checkinRaw) {
        const checkin = JSON.parse(checkinRaw);
        currentEnergy = checkin.energyLevel;
        preferredSessionLength = checkin.availableMinutes;
      }
    } catch {}

    return {
      ageRange,
      interests: Array.isArray(interests) ? interests : [],
      attentionSupport: sp.attentionSupport || 'off',
      readingSupport: sp.readingSupport || 'off',
      numericSupport: sp.numericSupport || 'off',
      languageSupport: sp.languageSupport || 'off',
      agencySupport: sp.agencySupport || 'off',
      audioSupport: sp.audioSupport || 'off',
      calmDensity: !!sp.calmDensity,
      activePreset: sp.activePreset || 'custom',
      preferredLearningStyle,
      preferredSessionLength,
      currentEnergy
    };
  }

  // --- Inferred Signals & User Agency over Inference ---
  public getInferredSignals(): InferredLearningSignal[] {
    return this.inferredSignals.filter(s => !s.rejected);
  }

  public rejectInferredSignal(signalId: string) {
    this.inferredSignals = this.inferredSignals.map(s => 
      s.id === signalId ? { ...s, rejected: true } : s
    );
    this.saveToStorage();
  }

  public removeInferredSignal(signalId: string) {
    this.inferredSignals = this.inferredSignals.filter(s => s.id !== signalId);
    this.saveToStorage();
  }

  public clearAllInferredSignals() {
    this.inferredSignals = [];
    this.saveToStorage();
  }

  // --- Learning Signals Recording & Representation Analytics ---
  public recordRepresentationOutcome(params: {
    conceptId: string;
    conceptTitle: string;
    subject: string;
    representation: RepresentationType;
    accuracy: number;
    hintUsageCount: number;
    completionTimeSeconds: number;
    completed?: boolean;
    userFeedback?: 'easy' | 'difficult' | 'neutral';
  }) {
    return this.recordOutcome({
      ...params,
      completed: params.completed ?? true
    });
  }

  public recordOutcome(params: {
    conceptId: string;
    conceptTitle: string;
    subject: string;
    representation: RepresentationType;
    accuracy: number;
    hintUsageCount: number;
    completionTimeSeconds: number;
    completed: boolean;
    userFeedback?: 'easy' | 'difficult' | 'neutral';
  }) {
    let item = this.analyticsHistory.find(a => a.conceptId === params.conceptId);
    if (!item) {
      item = {
        conceptId: params.conceptId,
        conceptTitle: params.conceptTitle,
        subject: params.subject,
        representationsTested: []
      };
      this.analyticsHistory.push(item);
    }

    item.representationsTested.push({
      type: params.representation,
      accuracy: params.accuracy,
      hintUsageCount: params.hintUsageCount,
      completionTimeSeconds: params.completionTimeSeconds,
      completed: params.completed,
      userFeedback: params.userFeedback,
      timestamp: Date.now()
    });

    // Check if we should infer a new learning preference pattern neutrally
    if (item.representationsTested.length >= 2) {
      const repOutcomes: Record<string, { totalAcc: number; hints: number; count: number }> = {};
      item.representationsTested.forEach(test => {
        if (!repOutcomes[test.type]) repOutcomes[test.type] = { totalAcc: 0, hints: 0, count: 0 };
        repOutcomes[test.type].totalAcc += test.accuracy;
        repOutcomes[test.type].hints += test.hintUsageCount;
        repOutcomes[test.type].count += 1;
      });

      // Compare representations
      let bestRep: RepresentationType | null = null;
      let bestScore = -1;

      Object.entries(repOutcomes).forEach(([rep, data]) => {
        const avgAcc = data.totalAcc / data.count;
        const avgHints = data.hints / data.count;
        const score = avgAcc * 100 - avgHints * 15;
        if (score > bestScore && data.count >= 1) {
          bestScore = score;
          bestRep = rep as RepresentationType;
        }
      });

      if (bestRep && bestRep !== 'text') {
        const repNames: Record<RepresentationType, string> = {
          text: 'Văn bản',
          chunk: 'Chia nhỏ từng bước',
          diagram: 'Sơ đồ trực quan',
          example: 'Ví dụ thực tế',
          audio: 'Nghe diễn đọc',
          practice: 'Thực hành tương tác',
          simple: 'Giải thích trực diện',
          visualMath: 'Toán học trực quan',
          literal: 'Nghĩa đen & Ngữ cảnh'
        };

        const insightText = `Bạn hoàn thành tốt hơn khi tiếp cận ${params.conceptTitle} dưới dạng "${repNames[bestRep]}".`;
        const existing = this.inferredSignals.find(s => s.conceptId === params.conceptId && s.preferredRepresentation === bestRep);
        if (!existing) {
          this.inferredSignals.unshift({
            id: `sig-${Date.now()}`,
            conceptId: params.conceptId,
            conceptTitle: params.conceptTitle,
            insight: insightText,
            preferredRepresentation: bestRep,
            confidence: 0.85,
            createdAt: Date.now()
          });
        }
      }
    }

    this.saveToStorage();
  }

  // --- Session Recovery & Friction Tracking ---
  public saveInterruptedSession(session: InterruptedSession) {
    try {
      localStorage.setItem(STORAGE_KEYS.INTERRUPTED, JSON.stringify(session));
    } catch (e) {
      console.warn('Error saving interrupted session:', e);
    }
  }

  public getInterruptedSession(): InterruptedSession | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.INTERRUPTED);
      if (!data) return null;
      const parsed: InterruptedSession = JSON.parse(data);
      // Valid if within 24 hours
      if (Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000) {
        return parsed;
      }
      this.clearInterruptedSession();
      return null;
    } catch {
      return null;
    }
  }

  public clearInterruptedSession() {
    try {
      localStorage.removeItem(STORAGE_KEYS.INTERRUPTED);
    } catch (e) {
      console.warn('Error clearing interrupted session:', e);
    }
  }

  // --- Task Initiation & Energy Adaptation ---
  public getAdaptedSessionParams(energyLevel: 'low' | 'medium' | 'high' = 'medium', requestedMinutes?: number) {
    if (requestedMinutes) {
      return {
        initialStepDuration: Math.min(requestedMinutes, 3),
        totalMinutes: requestedMinutes,
        chunkSize: requestedMinutes <= 5 ? 'micro' : 'standard',
        density: requestedMinutes <= 5 ? 'calm' : 'balanced'
      };
    }

    switch (energyLevel) {
      case 'low':
        return {
          initialStepDuration: 2, // "Bắt đầu 2 phút"
          totalMinutes: 5,
          chunkSize: 'micro',
          density: 'calm',
          suggestedRepresentation: 'example' as RepresentationType
        };
      case 'medium':
        return {
          initialStepDuration: 3,
          totalMinutes: 10,
          chunkSize: 'standard',
          density: 'balanced',
          suggestedRepresentation: 'chunk' as RepresentationType
        };
      case 'high':
        return {
          initialStepDuration: 5,
          totalMinutes: 15,
          chunkSize: 'detailed',
          density: 'standard',
          suggestedRepresentation: 'text' as RepresentationType
        };
    }
  }
}

export const adaptiveLearningService = new AdaptiveLearningEngine();
