import React, { useState } from 'react';
import { LessonActivity, RepresentationType, SupportProfile } from '../../types';
import { RiverMathVisual, RiverLiteratureVisual, RiverCodeVisual } from '../RiverVisuals';

interface ActivityContentProps {
  activity: LessonActivity;
  activeRepresentation: RepresentationType;
  supportProfile?: SupportProfile;
  onSpeak?: (text: string) => void;
}

export default function ActivityContent({
  activity,
  activeRepresentation,
  supportProfile,
  onSpeak
}: ActivityContentProps) {
  const isLargeText = supportProfile?.fontSize === 'large' || supportProfile?.fontSize === 'extra-large';
  const isSpacious = supportProfile?.lineHeight === 'spacious' || supportProfile?.lineHeight === 'relaxed';
  const isADHD = supportProfile?.attentionSupport === 'strong';

  const fontClass = 
    supportProfile?.fontFamily === 'lexend' 
      ? 'font-lexend' 
      : supportProfile?.fontFamily === 'atkinson'
      ? 'font-atkinson'
      : supportProfile?.fontFamily === 'dyslexic'
      ? 'font-dyslexic'
      : '';

  const alt = activity.alternativeRepresentations;
  const [selectedDiagramNode, setSelectedDiagramNode] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {/* Title & Badge */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          {activity.badge && (
            <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-wider">
              {activity.badge}
            </span>
          )}
          {activity.contextSnippet && (
            <span className="text-xs text-on-surface-variant line-clamp-1 italic">
              • {activity.contextSnippet}
            </span>
          )}
        </div>
        <h2
          className={`font-bold text-on-surface tracking-tight ${
            isLargeText ? 'text-2xl' : 'text-xl'
          } ${fontClass}`}
        >
          {activity.title}
        </h2>
      </div>

      {/* Subject Visual Artwork if available */}
      {activity.visualType && activeRepresentation !== 'simple' && (
        <div className="flex justify-center my-2 p-3 bg-surface-container-lowest rounded-2xl border border-surface-variant/30 overflow-hidden shadow-xs">
          {activity.visualType === 'math' && <RiverMathVisual className="w-full max-w-sm h-28" />}
          {activity.visualType === 'literature' && <RiverLiteratureVisual className="w-full max-w-sm h-28" />}
          {activity.visualType === 'code' && <RiverCodeVisual className="w-full max-w-sm h-28" />}
          {activity.visualType === 'english' && (
            <div className="flex flex-wrap gap-2 justify-center py-2">
              {['Desk', 'Lamp', 'Notebook'].map((w) => (
                <button
                  key={w}
                  onClick={() => onSpeak && onSpeak(w)}
                  className="px-3.5 py-2 bg-surface-container-low rounded-xl border border-surface-variant text-xs font-semibold text-primary flex items-center gap-1.5 hover:bg-primary/10 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">volume_up</span>
                  <span>{w}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Main Body Representation */}
      <div className="bg-surface-container-lowest rounded-3xl p-5 border border-surface-variant/40 shadow-ambient space-y-4">
        
        {/* 1. CHUNKED STEPS */}
        {activeRepresentation === 'chunk' && alt?.chunk ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
              <span className="material-symbols-outlined text-[18px]">format_list_numbered</span>
              <span>{alt.chunk.title || 'Chia nhỏ từng bước'}</span>
            </div>
            <div className="space-y-2.5">
              {alt.chunk.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-surface-container-low/80 rounded-2xl border border-surface-variant/50 flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className={`text-sm text-on-surface ${isSpacious ? 'leading-relaxed' : ''} ${fontClass}`}>
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : activeRepresentation === 'example' && alt?.example ? (
          /* 2. REAL WORLD EXAMPLE / DOMAIN ANALOGY */
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-wider">
              <span className="material-symbols-outlined text-[18px]">storefront</span>
              <span>{alt.example.title || 'Ví dụ thực tế'}</span>
            </div>
            <div className="p-4 bg-secondary-container/20 rounded-2xl border border-secondary/20 space-y-3">
              <p className={`text-sm text-on-surface leading-relaxed ${fontClass}`}>
                {alt.example.realWorldStory}
              </p>
              <div className="p-3 bg-surface-container-lowest rounded-xl border border-secondary/20 flex items-start gap-2 text-xs font-semibold text-secondary">
                <span className="material-symbols-outlined text-[18px] text-secondary shrink-0 mt-0.5">lightbulb</span>
                <div>
                  <span className="font-bold text-secondary block">Điểm rút ra:</span>
                  <span className="text-on-surface">{alt.example.takeaway}</span>
                </div>
              </div>
            </div>
          </div>
        ) : activeRepresentation === 'simple' && alt?.simple ? (
          /* 3. SIMPLE & LITERAL SUMMARY */
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-outline font-bold text-xs uppercase tracking-wider">
              <span className="material-symbols-outlined text-[18px]">summarize</span>
              <span>{alt.simple.title || 'Giải thích trực diện đơn giản'}</span>
            </div>
            <div className="p-4 bg-surface-container-low rounded-2xl border border-surface-variant space-y-2">
              <p className={`text-sm font-semibold text-on-surface leading-relaxed ${fontClass}`}>
                {alt.simple.summary}
              </p>
              <p className="text-[11px] text-on-surface-variant">
                ✓ Được tối giản câu chữ để giảm tải nhận thức và giúp bạn hiểu nhanh điểm cốt lõi.
              </p>
            </div>
          </div>
        ) : activeRepresentation === 'literal' && alt?.literal ? (
          /* 4. LITERAL MEANING & DOMAIN CONTEXT */
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
              <span className="material-symbols-outlined text-[18px]">menu_book</span>
              <span>Nghĩa tường minh & Ngữ cảnh</span>
            </div>
            <div className="space-y-2.5">
              <div className="p-3.5 bg-surface-container-low rounded-2xl border border-surface-variant/60 space-y-1">
                <span className="text-[11px] font-bold text-primary uppercase">Nghĩa đen trực tiếp:</span>
                <p className={`text-sm text-on-surface leading-relaxed ${fontClass}`}>{alt.literal.literal}</p>
              </div>
              {alt.literal.context && (
                <div className="p-3.5 bg-primary/5 rounded-2xl border border-primary/20 space-y-1">
                  <span className="text-[11px] font-bold text-on-surface-variant uppercase">Ngữ cảnh đối chiếu:</span>
                  <p className="text-xs text-on-surface-variant">{alt.literal.context}</p>
                </div>
              )}
            </div>
          </div>
        ) : activeRepresentation === 'diagram' && alt?.diagram ? (
          /* 5. CONCEPT DIAGRAM & NODE HIERARCHY */
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
              <span className="material-symbols-outlined text-[18px]">schema</span>
              <span>{alt.diagram.title || 'Sơ đồ khái niệm'}</span>
            </div>
            <div className="space-y-2">
              {alt.diagram.nodes.map((node, nIdx) => (
                <div
                  key={node.id || nIdx}
                  onClick={() => setSelectedDiagramNode(selectedDiagramNode === node.id ? null : node.id)}
                  className="p-3 rounded-2xl bg-surface-container-low border border-surface-variant/60 cursor-pointer hover:border-primary/50 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-[10px] font-bold flex items-center justify-center">
                        {nIdx + 1}
                      </span>
                      <span className="text-xs font-bold text-on-surface">{node.label}</span>
                    </div>
                    <span className="material-symbols-outlined text-sm text-on-surface-variant">
                      {selectedDiagramNode === node.id ? 'expand_less' : 'expand_more'}
                    </span>
                  </div>
                  {selectedDiagramNode === node.id && node.description && (
                    <p className="pt-2 text-xs text-on-surface-variant border-t border-surface-variant/30 mt-2">
                      {node.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : activeRepresentation === 'visualMath' && alt?.visualMath ? (
          /* 6. VISUAL MATH / DATA STEPS */
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
              <span className="material-symbols-outlined text-[18px]">functions</span>
              <span>{alt.visualMath.breakdown || 'Mô hình hóa số liệu'}</span>
            </div>
            <div className="space-y-2">
              {alt.visualMath.steps.map((st, sIdx) => (
                <div key={sIdx} className="p-3 bg-surface-container-low rounded-xl border border-surface-variant/50 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-primary">Bước {sIdx + 1}</span>
                  <span className="text-xs font-mono text-on-surface text-right flex-1">{st}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* 7. DEFAULT TEXT & FORMATTED CONTENT */
          <div className="space-y-3">
            <p
              className={`text-on-surface ${
                isLargeText ? 'text-base' : 'text-sm'
              } ${isSpacious ? 'leading-loose' : 'leading-relaxed'} whitespace-pre-line ${fontClass}`}
            >
              {activity.content}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
