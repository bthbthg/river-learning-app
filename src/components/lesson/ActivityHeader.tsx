import React from 'react';
import { LessonStage } from '../../types';

interface ActivityHeaderProps {
 currentStepIndex: number;
 totalSteps: number;
 currentStage: LessonStage;
 subject: string;
 durationMinutes?: number;
 onClose: () => void;
 onOpenRepresentationSwitcher: () => void;
 onToggleAudio?: () => void;
 isAudioPlaying?: boolean;
 onToggleCalmMode?: () => void;
 isCalmMode?: boolean;
}

const STAGE_LABELS: Record<LessonStage, { label: string; icon: string }> = {
 learn: { label: 'Học hiểu', icon: 'auto_awesome' },
 practice: { label: 'Luyện tập', icon: 'edit_note' },
 apply: { label: 'Ứng dụng', icon: 'rocket_launch' },
 review: { label: 'Ôn tập', icon: 'sync' }
};

export default function ActivityHeader({
 currentStepIndex,
 totalSteps,
 currentStage,
 subject,
 durationMinutes,
 onClose,
 onOpenRepresentationSwitcher,
 onToggleAudio,
 isAudioPlaying,
 onToggleCalmMode,
 isCalmMode
}: ActivityHeaderProps) {
 const percent = totalSteps > 0 ? Math.min(100, Math.round(((currentStepIndex + 1) / totalSteps) * 100)) : 0;

 return (
 <header className="fixed top-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-xl border-b border-surface-variant/30">
 <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
 {/* Close Button */}
 <button
 onClick={onClose}
 className="p-2 -ml-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-full transition-colors"
 title="Tạm dừng / Rời bài học"
 >
 <span className="material-symbols-outlined text-[22px]">close</span>
 </button>

 {/* Segmented Progress Center */}
 <div className="flex-1 max-w-md mx-auto space-y-1">
 <div className="flex items-center justify-between text-[11px] font-semibold text-on-surface-variant">
 <span className="flex items-center gap-1 text-primary">
 <span className="material-symbols-outlined text-[14px]">
 {STAGE_LABELS[currentStage]?.icon || 'school'}
 </span>
 <span>{STAGE_LABELS[currentStage]?.label || 'Bài học'}</span>
 </span>
 <span>
 Bước {currentStepIndex + 1} / {totalSteps} ({percent}%)
 </span>
 </div>

 <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden flex gap-0.5 p-0.5">
 <div
 className="h-full bg-primary rounded-full transition-all duration-300 ease-out"
 style={{ width: `${percent}%` }}
 />
 </div>
 </div>

 {/* Action Controls */}
 <div className="flex items-center gap-1">
 {/* Representation Switcher Button */}
 <button
 onClick={onOpenRepresentationSwitcher}
 className="px-2.5 py-1.5 rounded-full bg-secondary-container/40 text-secondary border border-secondary/20 text-xs font-semibold hover:bg-secondary-container transition-all flex items-center gap-1"
 title="Đổi cách học / Xem sơ đồ / Ví dụ"
 >
 <span className="material-symbols-outlined text-[16px]">tune</span>
 <span className="hidden">Thử cách khác</span>
 </button>

 {/* Calm Mode Toggle */}
 {onToggleCalmMode && (
 <button
 onClick={onToggleCalmMode}
 className={`p-1.5 rounded-full transition-colors ${
 isCalmMode
 ? 'bg-primary text-on-primary'
 : 'text-on-surface-variant hover:bg-surface-container'
 }`}
 title={isCalmMode ? 'Tắt chế độ Tối giản' : 'Bật chế độ Tối giản & Êm dịu'}
 >
 <span className="material-symbols-outlined text-[18px]">
 {isCalmMode ? 'spa' : 'filter_vintage'}
 </span>
 </button>
 )}

 {/* TTS Audio narration */}
 {onToggleAudio && (
 <button
 onClick={onToggleAudio}
 className={`p-1.5 rounded-full transition-colors ${
 isAudioPlaying
 ? 'bg-primary text-on-primary animate-pulse'
 : 'text-on-surface-variant hover:bg-surface-container'
 }`}
 title="Nghe giọng đọc"
 >
 <span className="material-symbols-outlined text-[18px]">
 {isAudioPlaying ? 'volume_up' : 'volume_mute'}
 </span>
 </button>
 )}
 </div>
 </div>
 </header>
 );
}
