import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';

export default function QuickChallengeScreen() {
 const navigate = useNavigate();
 const [seconds, setSeconds] = useState(179); // 02:59
 const [answer, setAnswer] = useState('');
 const [feedback, setFeedback] = useState<string | null>(null);
 const [isPlayingAudio, setIsPlayingAudio] = useState(false);

 const chips = ['Are', 'you', 'splitting', 'the', 'bill', 'evenly', '?'];

 useEffect(() => {
 const timer = setInterval(() => {
 setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
 }, 1000);
 return () => clearInterval(timer);
 }, []);

 const formatTimer = (sec: number) => {
 const m = Math.floor(sec / 60);
 const s = sec % 60;
 return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
 };

 const handleAddChip = (word: string) => {
 if (word === '?') {
 setAnswer((prev) => (prev.trim() ? `${prev.trim()}?` : '?'));
 } else {
 setAnswer((prev) => (prev.trim() ? `${prev.trim()} ${word}` : word));
 }
 };

 const handlePlaySample = () => {
 setIsPlayingAudio(true);
 const utterance = new SpeechSynthesisUtterance('Are you splitting the bill evenly?');
 utterance.lang = 'en-US';
 utterance.onend = () => setIsPlayingAudio(false);
 utterance.onerror = () => setIsPlayingAudio(false);
 window.speechSynthesis.speak(utterance);
 };

 const handleCheck = () => {
 const cleanAnswer = answer.trim().toLowerCase().replace(/[.,?]/g, '');
 if (cleanAnswer === 'are you splitting the bill evenly') {
 setFeedback('Tuyệt vời! Bạn đã dịch hoàn toàn chính xác.');
 setTimeout(() => {
 navigate('/lesson-feedback/correct');
 }, 900);
 } else {
 setFeedback('Gần đúng rồi! Gợi ý:"Are you splitting the bill evenly?"');
 }
 };

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col antialiased selection:bg-primary-container selection:text-on-primary-container">
 {/* Task Header */}
 <header className="flex items-center justify-between px-4 py-4 w-full max-w-2xl mx-auto pt-6">
 <button
 onClick={() => navigate(-1)}
 aria-label="Đóng thử thách"
 className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors active:scale-95"
 >
 <span className="material-symbols-outlined text-2xl">close</span>
 </button>
 <div className="flex items-center gap-2">
 <span className="material-symbols-outlined text-primary text-xl">timer</span>
 <span className="text-xs font-bold text-primary tracking-widest uppercase">Thử 3 Phút</span>
 </div>
 <div className="w-16 h-8 flex items-center justify-center bg-surface-container rounded-full shadow-xs text-on-surface">
 <span className="text-xs font-bold font-mono">{formatTimer(seconds)}</span>
 </div>
 </header>

 {/* Main Content Canvas */}
 <main className="flex-1 w-full max-w-2xl mx-auto px-4 flex flex-col mt-2">
 {/* Context Card */}
 <div className="bg-surface-container-low rounded-3xl p-6 shadow-[0_4px_24px_rgba(152,144,232,0.04)] mb-6 flex flex-col items-center text-center border border-surface-variant/50">
 {/* Context Image */}
 <div className="w-28 h-28 rounded-full bg-surface-container overflow-hidden mb-4 shadow-sm border border-outline-variant/20 flex items-center justify-center">
 <img
 alt="Minh họa hóa đơn"
 className="w-full h-full object-cover"
 src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwWgTUltaRJMqGPCXcbJ0IjuyDr6AKwCfYIK_Ie8QPF1y5RPkR892Ru1aUkV0S7mnR-ItG2eQpRVL4ZZqmJc1aA2xLeAbOz2EpTRGwJfwUjmGf_6UTbERvdLRyihw1Pro5eBrfDMxx1usnCJyyF8aa_yFdkWd7_FdmPsjV_0XQ-k_XSx9OATH3GBpIFlHe3IScoMvG_3EQcRmhiZB6ior2Adsl_AcmYuogC2R3ITgWCsseBf3fOOLVxg"
 />
 </div>
 <p className="text-xs font-bold text-secondary mb-1.5 uppercase tracking-wide">
 Dịch câu sau sang tiếng Anh
 </p>
 <h1 className="text-xl font-bold text-on-surface mb-3">
 Bạn có chia đều hóa đơn này không?
 </h1>
 <button
 onClick={handlePlaySample}
 className="flex items-center gap-2 text-primary hover:text-primary-fixed transition-colors text-sm font-semibold"
 >
 <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings:"'FILL' 1" }}>
 {isPlayingAudio ? 'volume_up' : 'volume_up'}
 </span>
 <span>Nghe phát âm chuẩn</span>
 </button>
 </div>

 {/* Input Area */}
 <div className="w-full flex-1 flex flex-col">
 <div className="relative w-full">
 <textarea
 value={answer}
 onChange={(e) => setAnswer(e.target.value)}
 className="w-full bg-surface border-2 border-outline-variant/40 rounded-2xl p-4 text-base text-on-surface placeholder:text-outline focus:border-primary focus:ring-0 transition-all outline-none resize-none shadow-inner min-h-[100px]"
 placeholder="Nhập câu trả lời của bạn hoặc chọn từ các thẻ dưới..."
 ></textarea>
 </div>

 {/* Keyboard Hints / Chips */}
 <div className="flex flex-wrap gap-2 mt-4">
 {chips.map((word, index) => (
 <button
 key={index}
 onClick={() => handleAddChip(word)}
 className="bg-surface-container hover:bg-surface-container-high text-on-surface px-4 py-2 rounded-xl text-sm font-medium transition-colors border border-outline-variant/30 shadow-xs active:scale-95"
 >
 {word}
 </button>
 ))}
 {answer && (
 <button
 onClick={() => setAnswer('')}
 className="text-xs font-semibold text-error px-3 py-2 hover:bg-error-container/20 rounded-xl"
 >
 Xóa tất cả
 </button>
 )}
 </div>
 </div>
 </main>

 {/* Feedback & Action Area */}
 <div className="w-full max-w-2xl mx-auto px-4 pb-8 pt-4 bg-background">
 <div className="min-h-10 flex items-center justify-center text-sm font-medium mb-3 text-center">
 {feedback && (
 <p className={feedback.startsWith('Tuyệt') ? 'text-primary font-bold' : 'text-secondary'}>
 {feedback}
 </p>
 )}
 </div>
 <button
 onClick={handleCheck}
 disabled={!answer.trim()}
 className={`w-full py-4 rounded-2xl font-bold text-base transition-all duration-200 shadow-md ${
 answer.trim()
 ? 'bg-primary hover:bg-primary/90 text-on-primary active:scale-[0.98]'
 : 'bg-surface-variant text-outline cursor-not-allowed opacity-60'
 }`}
 >
 Kiểm tra
 </button>
 </div>
 </div>
 );
}
