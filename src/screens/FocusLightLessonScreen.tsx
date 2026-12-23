import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { audioService } from '../services/AudioService';

export default function FocusLightLessonScreen() {
 const navigate = useNavigate();
 const [selectedOption, setSelectedOption] = useState<string | null>(null);
 const [showHint, setShowHint] = useState(false);

 const options = [
 { id: 'nucleus', label: 'Nucleus (Nhân tế bào)', desc: 'Chứa vật chất di truyền DNA' },
 { id: 'mitochondria', label: 'Mitochondria (Ty thể)', desc: 'Nhà máy năng lượng tổng hợp ATP' },
 { id: 'ribosome', label: 'Ribosome', desc: 'Trung tâm sinh tổng hợp protein' },
 { id: 'er', label: 'Endoplasmic Reticulum (Lưới nội chất)', desc: 'Hệ thống màng tổng hợp lipid & protein' }
 ];

 const handleCheckAnswer = () => {
 if (!selectedOption) return;
 audioService.playClickSound();
 if (selectedOption === 'mitochondria') {
 navigate('/lesson-feedback/correct');
 } else {
 navigate('/lesson-feedback/incorrect');
 }
 };

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col font-body-md antialiased pb-12">
 {/* Light Lesson Header */}
 <header className="sticky top-0 left-0 w-full z-40 bg-surface/90 backdrop-blur-md border-b border-surface-variant/30 px-6 py-4">
 <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
 <button
 onClick={() => navigate('/learn')}
 className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant transition-colors"
 >
 <span className="material-symbols-outlined text-[20px]">close</span>
 </button>

 <div className="flex items-center gap-2">
 <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-bold uppercase tracking-wider">
 SINH HỌC TẾ BÀO
 </span>
 </div>

 <button
 onClick={() => setShowHint(!showHint)}
 className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
 showHint ? 'bg-primary-container text-on-primary-container' : 'hover:bg-surface-container text-secondary'
 }`}
 >
 <span className="material-symbols-outlined text-[20px]">lightbulb</span>
 </button>
 </div>

 {/* Progress bar with droplet indicator */}
 <div className="max-w-3xl mx-auto mt-3 relative">
 <div className="w-full bg-surface-variant rounded-full h-1.5 overflow-hidden">
 <div className="bg-primary h-1.5 rounded-full" style={{ width: '65%' }}></div>
 </div>
 <div className="absolute top-1/2 -translate-y-1/2 left-[65%] -translate-x-1/2">
 <span className="material-symbols-outlined text-primary text-xs" style={{ fontVariationSettings:"'FILL' 1" }}>
 water_drop
 </span>
 </div>
 </div>
 </header>

 {/* Main Focus Question */}
 <main className="flex-1 max-w-2xl mx-auto w-full pt-32 px-4 flex flex-col justify-between">
 <div className="space-y-6">
 {/* Question Title */}
 <div>
 <span className="text-xs text-primary font-bold tracking-wide uppercase block mb-1">
 Câu hỏi trọng tâm
 </span>
 <h1 className="text-xl font-bold text-on-surface leading-tight">
 Bào quan nào đóng vai trò là"nhà máy năng lượng" của tế bào, chịu trách nhiệm tổng hợp phần lớn ATP?
 </h1>
 </div>

 {/* Hint Dropdown if opened */}
 {showHint && (
 <div className="p-4 rounded-2xl bg-secondary-container/30 border border-secondary/20 text-xs text-on-surface space-y-1 animate-in fade-in">
 <span className="font-bold text-secondary flex items-center gap-1">
 <span className="material-symbols-outlined text-sm">tips_and_updates</span>
 <span>Gợi ý:</span>
 </span>
 <p>Bào quan này có màng kép với các mào (cristae) giúp tối đa hóa diện tích bề mặt cho chuỗi chuyền electron.</p>
 </div>
 )}

 {/* Option Cards */}
 <div className="space-y-3 pt-2">
 {options.map((opt) => {
 const isSelected = selectedOption === opt.id;
 return (
 <div
 key={opt.id}
 onClick={() => {
 audioService.playClickSound();
 setSelectedOption(opt.id);
 }}
 className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
 isSelected
 ? 'bg-primary-container/20 border-primary shadow-ambient ring-2 ring-primary/20'
 : 'bg-surface-container-lowest border-outline-variant/30 hover:border-primary/40'
 }`}
 >
 <div className="flex items-center gap-3.5">
 <div
 className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
 isSelected ? 'border-primary bg-primary' : 'border-outline-variant'
 }`}
 >
 {isSelected && <div className="w-2 h-2 rounded-full bg-white"></div>}
 </div>
 <div>
 <p className="font-bold text-sm text-on-surface">{opt.label}</p>
 <p className="text-xs text-on-surface-variant">{opt.desc}</p>
 </div>
 </div>
 </div>
 );
 })}
 </div>
 </div>

 {/* Action Check Button */}
 <div className="pt-8 pb-4">
 <button
 onClick={handleCheckAnswer}
 disabled={!selectedOption}
 className={`w-full py-4 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-ambient ${
 selectedOption
 ? 'bg-primary text-on-primary hover:bg-primary/90 active:scale-98 cursor-pointer'
 : 'bg-surface-variant text-on-surface-variant/40 cursor-not-allowed'
 }`}
 >
 <span>Kiểm tra đáp án</span>
 <span className="material-symbols-outlined text-sm">arrow_forward</span>
 </button>
 </div>
 </main>
 </div>
 );
}
