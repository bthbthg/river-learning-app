import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { audioService } from '../services/AudioService';
import { lyriaMusicService } from '../services/LyriaMusicService';

export default function DeepFocusScreen() {
 const navigate = useNavigate();
 const [answer, setAnswer] = useState('');
 const [showHint, setShowHint] = useState(false);
 const [isSubmitted, setIsSubmitted] = useState(false);
 const [lastSaved, setLastSaved] = useState('Vừa lưu xong');

 useEffect(() => {
 lyriaMusicService.onRouteContext('Focus');
 }, []);

 const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
 setAnswer(e.target.value);
 setLastSaved('Đang lưu...');
 const timer = setTimeout(() => {
 setLastSaved('Vừa lưu xong');
 }, 600);
 return () => clearTimeout(timer);
 };

 const handleSubmit = () => {
 if (!answer.trim()) return;
 audioService.playSuccessSound();
 setIsSubmitted(true);
 };

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col font-body-md antialiased pb-12">
 {/* Top Bar for Deep Focus */}
 <header className="sticky top-0 left-0 w-full z-40 bg-surface/90 backdrop-blur-md border-b border-surface-variant/30 px-6 py-4">
 <div className="max-w-4xl mx-auto flex items-center justify-between">
 <button
 onClick={() => navigate('/learn')}
 className="flex items-center gap-1 text-on-surface-variant hover:text-on-surface text-sm font-bold"
 >
 <span className="material-symbols-outlined text-[20px]">close</span>
 <span>Rời chế độ tập trung</span>
 </button>

 <div className="flex flex-col items-center">
 <span className="text-[11px] uppercase tracking-wider font-bold text-secondary">
 VẬT LÝ LƯỢNG TỬ NÂNG CAO
 </span>
 <span className="text-xs font-bold text-primary">Câu hỏi 4 trên 10</span>
 </div>

 <div className="w-24 bg-surface-variant rounded-full h-2 overflow-hidden">
 <div className="bg-primary h-2 rounded-full" style={{ width: '40%' }}></div>
 </div>
 </div>
 </header>

 {/* Main Focus Area */}
 <main className="flex-1 max-w-3xl mx-auto w-full pt-28 px-4 flex flex-col justify-between">
 <div className="space-y-6">
 {/* Question / Essay Prompt */}
 <div className="bg-surface-container-lowest p-6 rounded-2xl border border-surface-variant/40 shadow-ambient">
 <h1 className="text-lg font-bold text-on-surface leading-snug">
 Hãy giải thích hiện tượng rối lượng tử (quantum entanglement) và ý nghĩa của nó đối với việc truyền tải thông tin qua khoảng cách không gian.
 </h1>
 <p className="text-xs text-on-surface-variant mt-2">
 Trình bày bằng ngôn từ của chính bạn. Hãy tập trung vào mối liên hệ trạng thái giữa hai hạt và định lý không truyền tin nhanh hơn ánh sáng (No-communication theorem).
 </p>
 </div>

 {/* Writing Textarea */}
 <div className="relative">
 <textarea
 value={answer}
 onChange={handleTextChange}
 placeholder="Bắt đầu câu trả lời chi tiết của bạn tại đây..."
 rows={9}
 className="w-full p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-on-surface leading-relaxed resize-none shadow-sm transition-all"
 />
 
 {/* Auto-save indicator */}
 <div className="absolute bottom-4 right-4 flex items-center gap-1.5 text-[11px] text-on-surface-variant bg-surface/80 backdrop-blur-xs px-2.5 py-1 rounded-full border border-surface-variant/30">
 <span className="material-symbols-outlined text-[14px] text-green-600">cloud_done</span>
 <span>{lastSaved}</span>
 </div>
 </div>

 {/* Hint Accordion */}
 <div className="bg-surface-container-low rounded-xl border border-surface-variant/40 overflow-hidden">
 <button
 onClick={() => setShowHint(!showHint)}
 className="w-full p-3.5 flex items-center justify-between text-left hover:bg-surface-container transition-colors"
 >
 <div className="flex items-center gap-2 text-xs font-bold text-secondary">
 <span className="material-symbols-outlined text-base">lightbulb</span>
 <span>Cần gợi ý định hướng?</span>
 </div>
 <span className="material-symbols-outlined text-sm text-on-surface-variant">
 {showHint ? 'expand_less' : 'expand_more'}
 </span>
 </button>
 
 {showHint && (
 <div className="p-4 pt-1 text-xs text-on-surface-variant border-t border-surface-variant/30 space-y-1.5 animate-in fade-in">
 <p>• <strong>Rối lượng tử:</strong> Trạng thái mà thuộc tính đo được của một hạt tức thời xác định thuộc tính của hạt kia bất kể khoảng cách.</p>
 <p>• <strong>Nghịch lý EPR:</strong> Einstein gọi là"tác động ma quái từ xa", nhưng không vi phạm thuyết tương đối hẹp vì không thể dùng để truyền thông tin cổ điển nhanh hơn ánh sáng.</p>
 </div>
 )}
 </div>
 </div>

 {/* Bottom Actions */}
 <div className="pt-8 pb-4 flex items-center justify-between gap-4">
 <button
 onClick={() => navigate('/lesson-light')}
 className="py-3 px-5 rounded-full bg-surface-container-high hover:bg-surface-dim text-on-surface font-bold text-xs transition-colors flex items-center gap-1.5"
 >
 <span className="material-symbols-outlined text-sm">swap_horiz</span>
 <span>Chuyển dạng trắc nghiệm</span>
 </button>

 {isSubmitted ? (
 <div className="flex items-center gap-2">
 <span className="text-xs font-bold text-green-600 flex items-center gap-1">
 <span className="material-symbols-outlined text-base">check_circle</span>
 <span>Đã nộp bài thành công!</span>
 </span>
 <button
 onClick={() => navigate('/lesson-feedback/correct')}
 className="py-3 px-6 rounded-full bg-primary text-on-primary font-bold text-xs hover:bg-primary/90 transition-all flex items-center gap-1.5"
 >
 <span>Xem đánh giá</span>
 <span className="material-symbols-outlined text-sm">arrow_forward</span>
 </button>
 </div>
 ) : (
 <button
 onClick={handleSubmit}
 disabled={!answer.trim()}
 className={`py-3.5 px-8 rounded-full font-bold text-xs transition-all flex items-center gap-2 ${
 answer.trim()
 ? 'bg-primary text-on-primary hover:bg-primary/90 shadow-ambient cursor-pointer'
 : 'bg-surface-variant text-on-surface-variant/50 cursor-not-allowed'
 }`}
 >
 <span>Nộp bài luận</span>
 <span className="material-symbols-outlined text-sm">send</span>
 </button>
 )}
 </div>
 </main>
 </div>
 );
}
