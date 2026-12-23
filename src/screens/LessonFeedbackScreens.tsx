import React from 'react';
import { useNavigate } from 'react-router';
import { audioService } from '../services/AudioService';

export function LessonCorrectScreen({
 title = 'Đúng rồi ✦',
 highlight = '15% của 800 = 120',
 explanation = 'Bạn đã áp dụng thành công phương pháp phân rã số: 10% (80) + 5% (40) = 120.',
 onContinue
}: {
 title?: string;
 highlight?: string;
 explanation?: string;
 onContinue?: () => void;
}) {
 const navigate = useNavigate();

 const handleNext = () => {
 audioService.playClickSound();
 if (onContinue) onContinue();
 else navigate('/progress');
 };

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col items-center justify-center p-6 relative overflow-hidden font-body-md antialiased">
 {/* Sparkle background glows */}
 <div className="absolute w-80 h-80 bg-primary-container/30 rounded-full blur-3xl pointer-events-none -top-10 -right-10"></div>
 <div className="absolute w-72 h-72 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none -bottom-10 -left-10"></div>

 <div className="max-w-md w-full bg-surface-container-lowest border border-outline-variant/30 rounded-3xl p-8 text-center flex flex-col items-center shadow-ambient relative z-10 pop-animation">
 {/* Glow Check & Star */}
 <div className="relative mb-6">
 <div className="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-[0_0_30px_rgba(91,83,167,0.3)]">
 <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 check
 </span>
 </div>
 <div className="absolute -top-1 -right-1 text-primary star-spin">
 <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 star
 </span>
 </div>
 </div>

 {/* Headline */}
 <h1 className="text-2xl font-bold text-on-surface mb-2 tracking-tight">
 {title}
 </h1>

 {/* Highlight Result Card */}
 <div className="w-full bg-primary-container/20 border border-primary/20 rounded-2xl p-4 my-4">
 <span className="font-mono text-lg font-bold text-primary block">
 {highlight}
 </span>
 </div>

 {/* Explanation */}
 <p className="text-xs text-on-surface-variant mb-8 leading-relaxed">
 {explanation}
 </p>

 {/* Continue Button */}
 <button
 onClick={handleNext}
 className="w-full py-4 rounded-full bg-primary text-on-primary font-bold text-sm hover:bg-primary/90 transition-all shadow-ambient active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
 >
 <span>Tiếp tục</span>
 <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
 </button>
 </div>
 </div>
 );
}

export function LessonIncorrectScreen({
 title = 'Chưa sao.',
 subtitle = 'Thử tách thành một bước nhỏ hơn nhé.',
 onRetry,
 onShowSolution
}: {
 title?: string;
 subtitle?: string;
 onRetry?: () => void;
 onShowSolution?: () => void;
}) {
 const navigate = useNavigate();

 const handleRetry = () => {
 audioService.playClickSound();
 if (onRetry) onRetry();
 else navigate(-1);
 };

 const handleSolution = () => {
 audioService.playClickSound();
 if (onShowSolution) onShowSolution();
 else navigate('/visual-math');
 };

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col items-center justify-center p-6 relative overflow-hidden font-body-md antialiased">
 {/* Background ambient shape */}
 <div className="absolute w-80 h-80 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none"></div>

 <div className="max-w-md w-full bg-surface-container-lowest border border-outline-variant/30 rounded-3xl p-8 text-center flex flex-col items-center shadow-ambient relative z-10 pop-animation">
 {/* Soft Lightbulb Icon */}
 <div className="w-20 h-20 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center mb-6 shadow-sm animate-subtle-pulse">
 <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 lightbulb
 </span>
 </div>

 {/* Headline */}
 <h1 className="text-2xl font-bold text-on-surface mb-2">
 {title}
 </h1>

 <p className="text-sm text-on-surface-variant font-medium mb-6">
 {subtitle}
 </p>

 {/* Small Steps Card */}
 <div className="w-full bg-surface-container-low border border-surface-variant/40 rounded-2xl p-4 mb-8 text-left space-y-2 text-xs">
 <div className="flex items-center gap-2">
 <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-[10px] font-bold">1</span>
 <span className="text-on-surface font-mono">10% của 800 = 80</span>
 </div>
 <div className="flex items-center gap-2">
 <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-[10px] font-bold">2</span>
 <span className="text-on-surface font-mono">5% của 800 = 40 (nửa của 10%)</span>
 </div>
 <div className="flex items-center gap-2 font-bold text-primary pt-1 border-t border-surface-variant/30">
 <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">✓</span>
 <span className="font-mono">80 + 40 = 120</span>
 </div>
 </div>

 {/* Action Buttons */}
 <div className="flex flex-col w-full gap-3">
 <button
 onClick={handleRetry}
 className="w-full py-3.5 px-6 rounded-full bg-primary text-on-primary font-bold text-xs hover:bg-primary/90 transition-all shadow-ambient active:scale-98 flex items-center justify-center gap-2"
 >
 <span className="material-symbols-outlined text-base">replay</span>
 <span>Thử lại</span>
 </button>

 <button
 onClick={handleSolution}
 className="w-full py-3 px-6 rounded-full bg-secondary-container text-on-secondary-container font-bold text-xs hover:bg-secondary-container/80 transition-all flex items-center justify-center gap-2"
 >
 <span className="material-symbols-outlined text-base">visibility</span>
 <span>Xem mô hình trực quan</span>
 </button>
 </div>
 </div>
 </div>
 );
}

export default function LessonFeedbackScreenWrapper() {
 return <LessonCorrectScreen />;
}
