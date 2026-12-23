import React from 'react';
import { RepresentationType, QuestionData, DeepLesson, MistakeRecord, AdaptedExplanation } from '../../types';
import { RiverDropletVisual, RiverDiamondVisual } from '../RiverVisuals';

// --- 1. PROGRESSIVE HINT DRAWER ---
interface ProgressiveHintDrawerProps {
 isOpen: boolean;
 hints: string[];
 currentHintLevel: number;
 onNextHint: () => void;
 onClose: () => void;
}

const HINT_TIER_NAMES = [
 'Mức 1: Nhắc lại ý niệm',
 'Mức 2: Gợi ý bước đầu',
 'Mức 3: Tách bài toán nhỏ',
 'Mức 4: Hướng dẫn chi tiết'
];

export function ProgressiveHintDrawer({
 isOpen,
 hints,
 currentHintLevel,
 onNextHint,
 onClose
}: ProgressiveHintDrawerProps) {
 if (!isOpen) return null;

 return (
 <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end justify-center p-0">
 <div className="w-full max-w-lg bg-surface-container-lowest rounded-t-3xl border border-surface-variant/40 shadow-2xl p-5 space-y-4 max-h-[85vh] overflow-y-auto">
 <div className="flex items-center justify-between">
 <div className="flex items-center gap-2 text-primary font-bold text-sm">
 <span className="material-symbols-outlined text-[20px]">lightbulb</span>
 <span>Gợi ý hỗ trợ từng bước ({currentHintLevel} / {hints.length})</span>
 </div>
 <button
 onClick={onClose}
 className="p-1 rounded-full text-on-surface-variant hover:bg-surface-container"
 >
 <span className="material-symbols-outlined text-[20px]">close</span>
 </button>
 </div>

 {/* Revealed Hints List */}
 <div className="space-y-3">
 {hints.slice(0, currentHintLevel).map((hint, idx) => (
 <div
 key={idx}
 className="p-3.5 bg-primary/5 rounded-2xl border border-primary/20 space-y-1"
 >
 <div className="text-[11px] font-bold text-primary uppercase tracking-wider">
 {HINT_TIER_NAMES[idx] || `Gợi ý ${idx + 1}`}
 </div>
 <p className="text-sm text-on-surface leading-relaxed">{hint}</p>
 </div>
 ))}
 </div>

 {/* Actions */}
 <div className="flex items-center justify-between gap-3 pt-2">
 {currentHintLevel < hints.length ? (
 <button
 onClick={onNextHint}
 className="flex-1 py-2.5 px-4 rounded-xl bg-secondary-container text-secondary font-bold text-xs hover:bg-secondary-container/80 transition-colors flex items-center justify-center gap-1.5"
 >
 <span className="material-symbols-outlined text-[16px]">add_circle</span>
 <span>Mở thêm gợi ý tiếp theo</span>
 </button>
 ) : (
 <span className="text-xs text-on-surface-variant italic">
 Đã mở hết tất cả các mức gợi ý.
 </span>
 )}
 <button
 onClick={onClose}
 className="py-2.5 px-5 rounded-xl bg-primary text-on-primary font-bold text-xs hover:bg-primary/90 transition-colors"
 >
 Đã hiểu, quay lại
 </button>
 </div>
 </div>
 </div>
 );
}

// --- 2. REPRESENTATION SWITCHER MODAL ---
interface RepresentationSwitcherModalProps {
 isOpen: boolean;
 activeRepresentation: RepresentationType;
 availableRepresentations: RepresentationType[];
 onSelect: (rep: RepresentationType) => void;
 onClose: () => void;
}

const REP_META: Record<RepresentationType, { label: string; desc: string; icon: string }> = {
 text: { label: 'Văn bản chuẩn', desc: 'Đầy đủ câu chữ và giải thích chi tiết', icon: 'subject' },
 chunk: { label: 'Chia nhỏ từng bước', desc: 'Tách thành các bước 1-2-3 dễ theo dõi', icon: 'format_list_numbered' },
 diagram: { label: 'Sơ đồ tư duy', desc: 'Hình dung quan hệ giữa các khái niệm', icon: 'account_tree' },
 example: { label: 'Ví dụ thực tế', desc: 'Gắn liền với đời sống hàng ngày', icon: 'storefront' },
 audio: { label: 'Nghe giọng đọc', desc: 'Dành cho khi mắt mỏi hoặc thích nghe', icon: 'headphones' },
 practice: { label: 'Luyện tập trực quan', desc: 'Thực hành tương tác trực tiếp', icon: 'touch_app' },
 simple: { label: 'Tối giản & Trực diện', desc: 'Ngắn gọn, không ẩn dụ, dễ nắm bắt', icon: 'summarize' },
 visualMath: { label: 'Toán học trực quan', desc: 'Chia nhỏ con số từng bước', icon: 'calculate' },
 literal: { label: 'Nghĩa đen & Ngữ cảnh', desc: 'Giải thích rõ ràng nghĩa gốc', icon: 'menu_book' }
};

export function RepresentationSwitcherModal({
 isOpen,
 activeRepresentation,
 availableRepresentations,
 onSelect,
 onClose
}: RepresentationSwitcherModalProps) {
 if (!isOpen) return null;

 return (
 <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
 <div className="w-full max-w-md bg-surface-container-lowest rounded-3xl border border-surface-variant/40 shadow-2xl p-6 space-y-4">
 <div className="flex items-center justify-between">
 <div className="space-y-0.5">
 <h3 className="font-bold text-on-surface text-base">Chọn cách học phù hợp</h3>
 <p className="text-xs text-on-surface-variant">
 RIVER tôn trọng cách não bộ của bạn tiếp nhận thông tin tốt nhất.
 </p>
 </div>
 <button
 onClick={onClose}
 className="p-1 rounded-full text-on-surface-variant hover:bg-surface-container"
 >
 <span className="material-symbols-outlined text-[20px]">close</span>
 </button>
 </div>

 <div className="space-y-2">
 {availableRepresentations.map((rep) => {
 const meta = REP_META[rep] || { label: rep, desc: '', icon: 'school' };
 const isActive = activeRepresentation === rep;
 return (
 <button
 key={rep}
 onClick={() => {
 onSelect(rep);
 onClose();
 }}
 className={`w-full p-3 rounded-2xl border text-left flex items-start gap-3 transition-all ${
 isActive
 ? 'bg-primary/10 border-primary shadow-xs ring-2 ring-primary/20'
 : 'bg-surface-container-low border-surface-variant/50 hover:bg-surface-container-high'
 }`}
 >
 <div
 className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
 isActive ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-primary'
 }`}
 >
 <span className="material-symbols-outlined text-[18px]">{meta.icon}</span>
 </div>
 <div className="flex-1 min-w-0">
 <div className="text-xs font-bold text-on-surface">{meta.label}</div>
 <div className="text-[11px] text-on-surface-variant line-clamp-1">{meta.desc}</div>
 </div>
 {isActive && (
 <span className="material-symbols-outlined text-primary text-[18px]">check</span>
 )}
 </button>
 );
 })}
 </div>
 </div>
 </div>
 );
}

// --- 3. RECAP & COMPLETION SCREEN ---
interface LessonRecapScreenProps {
 lesson: DeepLesson;
 elapsedSeconds: number;
 mistakes: MistakeRecord[];
 onFinish: (paceFeedback?: string) => void;
 onReviewMistake?: (mistake: MistakeRecord) => void;
}

export function LessonRecapScreen({
 lesson,
 elapsedSeconds,
 mistakes,
 onFinish,
 onReviewMistake
}: LessonRecapScreenProps) {
 const minutes = Math.ceil(elapsedSeconds / 60);

 return (
 <div className="max-w-xl mx-auto py-8 px-4 space-y-6 animate-fade-in">
 {/* Visual celebration banner */}
 <div className="text-center space-y-3 bg-surface-container-lowest p-6 rounded-3xl border border-surface-variant/40 shadow-ambient">
 <div className="flex justify-center">
 <RiverDropletVisual className="w-16 h-16" />
 </div>
 <div className="space-y-1">
 <h2 className="text-2xl font-black text-on-surface tracking-tight">
 Hoàn thành trọn vẹn!
 </h2>
 <p className="text-xs text-on-surface-variant">
 Bạn vừa làm chủ bài học &ldquo;{lesson.title}&rdquo; trong {minutes} phút.
 </p>
 </div>

 {/* Reward cards */}
 <div className="flex justify-center gap-3 pt-2">
 <div className="px-4 py-2 bg-primary/10 rounded-2xl border border-primary/20 flex items-center gap-2">
 <RiverDiamondVisual className="w-6 h-6" />
 <span className="text-xs font-bold text-primary">+3 Kim cương</span>
 </div>
 <div className="px-4 py-2 bg-secondary-container/40 rounded-2xl border border-secondary/20 flex items-center gap-2">
 <span className="material-symbols-outlined text-[20px] text-secondary">bolt</span>
 <span className="text-xs font-bold text-secondary">+50 XP</span>
 </div>
 </div>
 </div>

 {/* Key Takeaways (1-3 bullets) */}
 <div className="bg-surface-container-lowest p-5 rounded-3xl border border-surface-variant/40 space-y-3 shadow-xs">
 <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
 <span className="material-symbols-outlined text-[18px]">bookmark_added</span>
 <span>Điểm đọng lại then chốt</span>
 </div>
 <div className="space-y-2">
 {lesson.takeaways.map((takeaway, idx) => (
 <div key={idx} className="flex items-start gap-2.5 text-xs text-on-surface">
 <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
 <p className="leading-relaxed">{takeaway}</p>
 </div>
 ))}
 </div>
 </div>

 {/* Mistake Bank Reflection (if any) */}
 {mistakes.length > 0 && (
 <div className="bg-surface-container-lowest p-5 rounded-3xl border border-error/20 space-y-3">
 <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
 <span className="material-symbols-outlined text-[18px] text-error">replay</span>
 <span>Kho câu hỏi cần lưu ý ({mistakes.length})</span>
 </div>
 <p className="text-xs text-on-surface-variant">
 Sai sót là một phần tự nhiên của học tập. Bạn có thể xem lại để nhớ lâu hơn:
 </p>
 <div className="space-y-2">
 {mistakes.map((m) => (
 <div
 key={m.id}
 className="p-3 bg-surface-container-low rounded-2xl border border-surface-variant text-xs space-y-1"
 >
 <div className="font-semibold text-on-surface">{m.prompt}</div>
 <div className="text-primary font-medium">✓ Lời giải: {m.correctAnswer}</div>
 </div>
 ))}
 </div>
 </div>
 )}

 {/* Post-lesson feedback rating */}
 <div className="p-4 bg-surface-container-lowest rounded-2xl border border-surface-variant/40 space-y-2 text-center">
 <span className="text-xs text-on-surface-variant font-medium">
 Bạn cảm thấy nhịp độ và cách diễn giải của bài học này thế nào?
 </span>
 <div className="flex justify-center gap-2 pt-1">
 {['Dễ hiểu', 'Vừa vặn', 'Hơi dài', 'Cần thêm ví dụ'].map((f) => (
 <button
 key={f}
 onClick={() => onFinish(f)}
 className="px-3 py-1.5 rounded-xl bg-surface-container border border-surface-variant text-[11px] font-semibold text-on-surface hover:bg-primary/10 hover:border-primary/30 transition-colors"
 >
 {f}
 </button>
 ))}
 </div>
 </div>

 {/* Primary Finish Button */}
 <button
 onClick={() => onFinish()}
 className="w-full py-4 rounded-2xl bg-primary text-on-primary font-bold text-sm hover:bg-primary/90 shadow-md transition-all flex items-center justify-center gap-2"
 >
 <span>Hoàn thành & Trở về</span>
 <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
 </button>
 </div>
 );
}


// --- 4. ADAPTIVE STRUGGLE REPAIR MODAL (THE GOLDEN AI MOMENT) ---
export interface AdaptiveRepairModalProps {
  isOpen: boolean;
  adaptedExplanation: AdaptedExplanation | null;
  conceptTitle: string;
  onRetry: () => void;
  onClose: () => void;
}

export function AdaptiveRepairModal({
  isOpen,
  adaptedExplanation,
  conceptTitle,
  onRetry,
  onClose,
}: AdaptiveRepairModalProps) {
  if (!isOpen || !adaptedExplanation) return null;

  const classificationLabels: Record<string, { label: string; icon: string }> = {
    misconception: { label: 'Góc nhìn mới', icon: 'lightbulb' },
    low_confidence: { label: 'Ví dụ thực tế', icon: 'storefront' },
    visual_need: { label: 'Tách bước trực quan', icon: 'schema' },
    term_confusion: { label: 'Bản chất khái niệm', icon: 'menu_book' },
    step_confusion: { label: 'Trình tự từng bước', icon: 'format_list_numbered' },
  };

  const meta = classificationLabels[adaptedExplanation.classification] || {
    label: 'Cách tiếp cận khác',
    icon: 'auto_awesome',
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-surface-container-lowest rounded-3xl border border-primary/30 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
        {/* Header Badge */}
        <div className="flex items-center justify-between pb-2 border-b border-surface-variant/30">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                {meta.icon}
              </span>
            </span>
            <div>
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider block">
                RIVER đổi cách giải thích
              </span>
              <h3 className="text-sm font-bold text-on-surface">
                {adaptedExplanation.headline || 'Thử nhìn theo cách này nhé?'}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-variant/40"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Concept Focus */}
        <div className="text-xs font-semibold text-primary px-3 py-1 bg-primary/5 rounded-xl inline-block">
          Khái niệm: {conceptTitle}
        </div>

        {/* Adapted Content */}
        <div className="p-4 bg-surface-container-low rounded-2xl border border-surface-variant/50 space-y-2.5">
          <p className="text-xs text-on-surface leading-relaxed font-medium">
            {adaptedExplanation.adaptedContent}
          </p>

          {adaptedExplanation.analogyOrModel && (
            <div className="p-3 bg-secondary-container/20 rounded-xl border border-secondary/20 flex items-start gap-2.5 text-xs text-on-surface">
              <span className="material-symbols-outlined text-secondary text-base shrink-0 mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>
                tips_and_updates
              </span>
              <div className="leading-relaxed">
                <span className="font-bold text-secondary block mb-0.5">Gợi ý liên hệ:</span>
                {adaptedExplanation.analogyOrModel}
              </div>
            </div>
          )}
        </div>

        {/* Quick check hint */}
        {adaptedExplanation.quickCheckHint && (
          <div className="p-3 bg-surface-container-lowest rounded-xl border border-surface-variant text-[11px] text-on-surface-variant flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-sm">info</span>
            <span>{adaptedExplanation.quickCheckHint}</span>
          </div>
        )}

        {/* Action button */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-3 rounded-2xl bg-surface-container text-xs font-semibold text-on-surface hover:bg-surface-container-high"
          >
            Để sau
          </button>
          <button
            onClick={onRetry}
            className="flex-1 py-3 px-4 rounded-2xl bg-primary text-on-primary font-bold text-xs shadow-md hover:bg-primary/90 active:scale-95 transition-all flex items-center justify-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">refresh</span>
            <span>Đã hiểu, thử lại câu này</span>
          </button>
        </div>
      </div>
    </div>
  );
}
