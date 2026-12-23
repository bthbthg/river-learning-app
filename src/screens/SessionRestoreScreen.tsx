import React from 'react';
import { useNavigate } from 'react-router';
import { audioService } from '../services/AudioService';

export default function SessionRestoreScreen({
 onContinue,
 onRestart,
 onDismiss,
 currentPart = 4,
 totalParts = 7,
 lessonTitle = 'Phần trăm và Tỷ lệ ứng dụng',
 isModal = false
}: {
 onContinue?: () => void;
 onRestart?: () => void;
 onDismiss?: () => void;
 currentPart?: number;
 totalParts?: number;
 lessonTitle?: string;
 isModal?: boolean;
}) {
 const navigate = useNavigate();

 const handleContinue = () => {
 audioService.playClickSound();
 if (onContinue) onContinue();
 else navigate('/learn');
 };

 const handleRestart = () => {
 audioService.playClickSound();
 if (onRestart) onRestart();
 else navigate('/learn');
 };

 const handleDismiss = () => {
 audioService.playClickSound();
 if (onDismiss) onDismiss();
 else navigate('/home');
 };

 const progressPercent = Math.round((currentPart / totalParts) * 100);

 const content = (
 <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-3xl p-8 max-w-md w-full shadow-[0_8px_32px_rgba(152,144,232,0.12)] text-center flex flex-col items-center">
 {/* Icon */}
 <div className="w-16 h-16 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center mb-6 shadow-sm">
 <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 restore
 </span>
 </div>

 {/* Headline */}
 <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-3 font-bold">
 Bạn muốn tiếp tục phần đang học không?
 </h1>

 {/* Description */}
 <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
 Chúng tôi đã lưu lại quá trình học bài <strong className="text-primary">{lessonTitle}</strong>. Bạn có thể tiếp tục ngay bây giờ hoặc bắt đầu lại từ đầu.
 </p>

 {/* Progress Widget */}
 <div className="w-full bg-surface-container-low p-4 rounded-2xl mb-8 border border-outline-variant/20">
 <div className="flex justify-between items-center mb-2">
 <span className="font-label-md text-label-md text-on-surface-variant font-medium">Tiến độ hiện tại:</span>
 <span className="font-label-md text-label-md text-primary font-bold">{currentPart} / {totalParts} phần</span>
 </div>
 <div className="w-full bg-surface-variant rounded-full h-2 overflow-hidden">
 <div
 className="bg-primary h-2 rounded-full transition-all duration-500 river-wave-effect"
 style={{ width: `${progressPercent}%` }}
 ></div>
 </div>
 </div>

 {/* Action Buttons */}
 <div className="flex flex-col w-full gap-3">
 <button
 onClick={handleContinue}
 className="w-full py-3.5 px-6 rounded-full bg-primary text-on-primary font-label-md text-label-md font-bold hover:bg-primary/90 transition-all shadow-[0_4px_16px_rgba(91,83,167,0.2)] active:scale-98 flex items-center justify-center gap-2"
 >
 <span>Tiếp tục</span>
 <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
 </button>

 <button
 onClick={handleRestart}
 className="w-full py-3.5 px-6 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md font-bold hover:bg-secondary-container/80 transition-all active:scale-98"
 >
 Bắt đầu lại
 </button>

 <button
 onClick={handleDismiss}
 className="w-full py-2 px-6 rounded-full text-on-surface-variant font-label-md text-label-md font-medium hover:text-on-surface transition-colors"
 >
 Để sau
 </button>
 </div>
 </div>
 );

 if (isModal) {
 return (
 <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
 {content}
 </div>
 );
 }

 return (
 <div className="bg-background min-h-full flex items-center justify-center p-4">
 {content}
 </div>
 );
}
