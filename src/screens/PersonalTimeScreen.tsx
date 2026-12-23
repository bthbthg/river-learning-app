import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { musicService, SoundAsset, RIVER_SOUND_LIBRARY } from '../services/MusicService';

type PersonalTimeTab = 'sound' | 'curiosity' | 'journal' | 'rest';

const CURIOSITY_PROMPTS = [
 {
 id: 'c-1',
 title: 'Nhìn ra ngoài và để ý 3 thứ',
 instruction: 'Hãy phóng tầm mắt ra cửa sổ hoặc quanh phòng. Tìm 3 đồ vật hoặc màu sắc mà bình thường bạn ít chú ý tới.',
 icon: 'visibility',
 },
 {
 id: 'c-2',
 title: 'Lắng nghe âm thanh căn phòng',
 instruction: 'Nhắm mắt trong 20 giây và lắng nghe: Bạn nghe thấy tiếng gió, tiếng quạt hay âm thanh nào từ phía xa?',
 icon: 'hearing',
 },
 {
 id: 'c-3',
 title: 'Tìm một vật màu xanh lam',
 instruction: 'Tìm một vật màu xanh lam quanh bạn. Quan sát hình dáng và bề mặt của nó trong giây lát.',
 icon: 'palette',
 },
 {
 id: 'c-4',
 title: 'Một sự thật nhỏ thú vị',
 instruction: 'Ánh sáng từ Mặt Trời mất 8 phút 20 giây để đến Trái Đất. Khi bạn nhìn ánh nắng ngoài kia, bạn đang nhìn thấy quá khứ cách đây 8 phút.',
 icon: 'lightbulb',
 },
];

export default function PersonalTimeScreen() {
 const navigate = useNavigate();
 const [activeTab, setActiveTab] = useState<PersonalTimeTab>('sound');
 const [selectedDuration, setSelectedDuration] = useState<number>(5); // minutes, 0 = free
 const [secondsRemaining, setSecondsRemaining] = useState<number>(5 * 60);
 const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);
 const [isFinished, setIsFinished] = useState<boolean>(false);
 const [journalText, setJournalText] = useState<string>('');
 const [curiosityIndex, setCuriosityIndex] = useState<number>(0);
 const [selectedSoundId, setSelectedSoundId] = useState<string>('nature-stream');

 // Trigger contextual music on enter
 useEffect(() => {
 musicService.onRouteContext('PersonalTime');
 }, []);

 // Timer countdown
 useEffect(() => {
 if (!isTimerRunning || selectedDuration === 0) return;

 const timer = setInterval(() => {
 setSecondsRemaining((prev) => {
 if (prev <= 1) {
 clearInterval(timer);
 setIsFinished(true);
 musicService.playCompletionCue('Soft Landing');
 return 0;
 }
 return prev - 1;
 });
 }, 1000);

 return () => clearInterval(timer);
 }, [isTimerRunning, selectedDuration]);

 const handleSelectDuration = (mins: number) => {
 setSelectedDuration(mins);
 setSecondsRemaining(mins * 60);
 setIsTimerRunning(mins > 0);
 setIsFinished(false);
 };

 const handleSelectSound = (sound: SoundAsset) => {
 setSelectedSoundId(sound.id);
 musicService.selectTrack(sound);
 musicService.play(sound);
 };

 const formatTime = (secs: number) => {
 const m = Math.floor(secs / 60);
 const s = secs % 60;
 return `${m}:${s < 10 ? '0' : ''}${s}`;
 };

 const sounds = RIVER_SOUND_LIBRARY.filter((s) => s.family === 'nature' || s.family === 'lofi');

 return (
 <div className="min-h-full bg-background text-on-background flex flex-col antialiased selection:bg-primary-container selection:text-on-primary-container relative overflow-x-hidden">
 {/* Ambient background glow */}
 <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary-container/15 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse"></div>

 {/* Top Header */}
 <header className="sticky top-0 w-full z-40 bg-surface/80 backdrop-blur-xl border-b border-surface-variant/30">
 <div className="flex justify-between items-center px-gutter h-16 max-w-4xl mx-auto w-full">
 <div className="flex items-center gap-2 text-primary">
 <span className="material-symbols-outlined text-[24px]">self_improvement</span>
 <span className="font-headline-md text-base font-bold text-on-surface">Dành thời gian cho bản thân</span>
 </div>

 <button
 onClick={() => navigate('/home')}
 className="text-xs font-semibold px-4 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant transition-all border border-outline-variant/20 active:scale-95 cursor-pointer"
 >
 Rời khoảng nghỉ
 </button>
 </div>
 </header>

 {/* Main Container */}
 <main className="flex-1 max-w-2xl mx-auto w-full px-gutter pt-24 pb-16 flex flex-col items-center">
 {!isFinished ? (
 <>
 {/* Header statement */}
 <div className="text-center space-y-2 mb-8 animate-in fade-in duration-300">
 <span className="text-[11px] font-bold uppercase tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">
 Khoảng nghỉ tự nguyện
 </span>
 <h1 className="font-headline-lg-mobile text-2xl font-bold text-on-surface">
 Cho mình một khoảng nghỉ.
 </h1>
 <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
 Không cần học ngay. Bạn có thể quay lại bất cứ khi nào cảm thấy sẵn sàng.
 </p>
 </div>

 {/* Duration Selector */}
 <div className="flex items-center gap-2 p-1.5 bg-surface-container-low rounded-2xl border border-surface-variant/40 mb-8">
 {[
 { label: '2 phút', val: 2 },
 { label: '5 phút', val: 5 },
 { label: '10 phút', val: 10 },
 { label: 'Tự do', val: 0 },
 ].map((item) => (
 <button
 key={item.val}
 onClick={() => handleSelectDuration(item.val)}
 className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
 selectedDuration === item.val
 ? 'bg-primary text-on-primary shadow-sm'
 : 'text-on-surface-variant hover:text-on-surface'
 }`}
 >
 {item.label}
 </button>
 ))}
 </div>

 {/* Countdown Display if timed */}
 {selectedDuration > 0 && (
 <div className="mb-6 flex items-center gap-3 px-5 py-2.5 rounded-full bg-surface-container-lowest border border-surface-variant/50 shadow-ambient">
 <span className="material-symbols-outlined text-primary text-lg animate-pulse">timer</span>
 <span className="font-stat-number text-lg font-bold text-on-surface">
 {formatTime(secondsRemaining)}
 </span>
 <button
 onClick={() => setIsTimerRunning(!isTimerRunning)}
 className="p-1 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
 title={isTimerRunning ? 'Tạm dừng' : 'Tiếp tục'}
 >
 <span className="material-symbols-outlined text-base">
 {isTimerRunning ? 'pause' : 'play_arrow'}
 </span>
 </button>
 </div>
 )}

 {/* Activity Category Tabs */}
 <div className="flex items-center justify-center gap-1.5 p-1 bg-surface-container-low rounded-2xl border border-surface-variant/40 w-full max-w-md mb-8">
 {[
 { id: 'sound' as PersonalTimeTab, label: 'Âm thanh', icon: 'graphic_eq' },
 { id: 'curiosity' as PersonalTimeTab, label: 'Quan sát', icon: 'explore' },
 { id: 'journal' as PersonalTimeTab, label: 'Viết nhẹ', icon: 'edit_note' },
 { id: 'rest' as PersonalTimeTab, label: 'Tĩnh lặng', icon: 'spa' },
 ].map((tab) => (
 <button
 key={tab.id}
 onClick={() => setActiveTab(tab.id)}
 className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
 activeTab === tab.id
 ? 'bg-surface-container-lowest text-primary shadow-ambient'
 : 'text-on-surface-variant hover:text-on-surface'
 }`}
 >
 <span className="material-symbols-outlined text-sm">{tab.icon}</span>
 <span>{tab.label}</span>
 </button>
 ))}
 </div>

 {/* Tab 1: Soundscape Selection */}
 {activeTab === 'sound' && (
 <div className="w-full space-y-3 animate-in fade-in duration-200">
 <p className="text-xs text-on-surface-variant text-center mb-4">
 Chọn một khung cảnh âm thanh tự nhiên hoặc giai điệu êm dịu:
 </p>
 <div className="grid grid-cols-1 gap-3">
 {sounds.map((sound) => {
 const isSelected = selectedSoundId === sound.id;
 return (
 <div
 key={sound.id}
 onClick={() => handleSelectSound(sound)}
 className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
 isSelected
 ? 'bg-primary-container/20 border-primary shadow-ambient'
 : 'bg-surface-container-lowest border-surface-variant/40 hover:bg-surface-container-low'
 }`}
 >
 <div className="flex items-center gap-3">
 <div
 className={`w-10 h-10 rounded-xl flex items-center justify-center ${
 isSelected ? 'bg-primary text-white' : 'bg-surface-container text-primary'
 }`}
 >
 <span className="material-symbols-outlined text-lg">
 {sound.family === 'nature' ? 'nature' : 'piano'}
 </span>
 </div>
 <div>
 <h4 className="text-sm font-bold text-on-surface">{sound.title}</h4>
 <p className="text-[11px] text-on-surface-variant">{sound.categoryName}</p>
 </div>
 </div>
 {isSelected && (
 <span className="material-symbols-outlined text-primary text-lg">volume_up</span>
 )}
 </div>
 );
 })}
 </div>
 </div>
 )}

 {/* Tab 2: Curiosity & Observational mini-action */}
 {activeTab === 'curiosity' && (
 <div className="w-full bg-surface-container-lowest rounded-3xl p-6 border border-surface-variant/40 shadow-ambient space-y-6 animate-in fade-in duration-200 text-center">
 <div className="w-14 h-14 rounded-2xl bg-primary-container/30 text-primary flex items-center justify-center mx-auto">
 <span className="material-symbols-outlined text-3xl">
 {CURIOSITY_PROMPTS[curiosityIndex].icon}
 </span>
 </div>
 <div className="space-y-2">
 <h3 className="font-headline-md text-lg font-bold text-on-surface">
 {CURIOSITY_PROMPTS[curiosityIndex].title}
 </h3>
 <p className="text-sm text-on-surface-variant leading-relaxed max-w-md mx-auto">
 {CURIOSITY_PROMPTS[curiosityIndex].instruction}
 </p>
 </div>
 <button
 onClick={() => setCuriosityIndex((prev) => (prev + 1) % CURIOSITY_PROMPTS.length)}
 className="px-5 py-2.5 rounded-full bg-surface-container-low hover:bg-surface-container text-primary text-xs font-semibold transition-all border border-outline-variant/30 active:scale-95 inline-flex items-center gap-1.5 cursor-pointer"
 >
 <span className="material-symbols-outlined text-sm">shuffle</span>
 <span>Xem điều quan sát khác</span>
 </button>
 </div>
 )}

 {/* Tab 3: Freeform Journal (Zero pressure) */}
 {activeTab === 'journal' && (
 <div className="w-full bg-surface-container-lowest rounded-3xl p-6 border border-surface-variant/40 shadow-ambient space-y-4 animate-in fade-in duration-200">
 <div className="flex items-center justify-between">
 <span className="text-xs font-semibold text-on-surface">Ghi chép tự do</span>
 <span className="text-[11px] text-on-surface-variant">Không lưu điểm, không phán xét</span>
 </div>
 <textarea
 value={journalText}
 onChange={(e) => setJournalText(e.target.value)}
 placeholder="Bạn đang nghĩ gì trong đầu lúc này? Viết vài dòng tùy ý..."
 className="w-full h-36 bg-surface-container-low border border-surface-variant/40 rounded-2xl p-4 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary resize-none"
 ></textarea>
 <p className="text-[11px] text-on-surface-variant text-right">
 Dòng chữ sẽ giữ nguyên trong phiên này để bạn nhẹ lòng.
 </p>
 </div>
 )}

 {/* Tab 4: Rest / Nothing to do */}
 {activeTab === 'rest' && (
 <div className="w-full py-8 flex flex-col items-center text-center space-y-6 animate-in fade-in duration-200">
 <div className="relative w-40 h-40 flex items-center justify-center">
 <div className="absolute inset-0 bg-primary/10 rounded-full animate-ping opacity-30"></div>
 <div className="w-28 h-28 rounded-full bg-primary-container/20 border border-primary/20 flex items-center justify-center">
 <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings:"'FILL' 0, 'wght' 200" }}>
 air
 </span>
 </div>
 </div>
 <div className="space-y-1">
 <p className="font-headline-md text-base font-bold text-on-surface">Không cần làm gì cả.</p>
 <p className="text-xs text-on-surface-variant">Hãy để tâm trí thả lỏng trong vài phút yên bình.</p>
 </div>
 </div>
 )}
 </>
 ) : (
 /* Completion State */
 <div className="w-full max-w-md bg-surface-container-lowest rounded-3xl p-8 border border-surface-variant/50 shadow-ambient text-center space-y-6 animate-in fade-in duration-300">
 <div className="w-16 h-16 rounded-full bg-primary-container/30 text-primary flex items-center justify-center mx-auto">
 <span className="material-symbols-outlined text-3xl">check_circle</span>
 </div>

 <div className="space-y-2">
 <h2 className="font-headline-lg-mobile text-2xl font-bold text-on-surface">
 Khoảng nghỉ đã hoàn tất.
 </h2>
 <p className="text-sm text-on-surface-variant">
 Bạn cảm thấy thế nào? Muốn tiếp tục việc học hay làm điều gì khác?
 </p>
 </div>

 <div className="flex flex-col gap-3 pt-2">
 <button
 onClick={() => navigate('/learn')}
 className="w-full py-3.5 rounded-full bg-primary text-on-primary font-label-md text-xs font-bold shadow-md hover:bg-primary/95 transition-all active:scale-95 cursor-pointer"
 >
 Tiếp tục học
 </button>
 <button
 onClick={() => navigate('/explore')}
 className="w-full py-3.5 rounded-full bg-surface-container-low hover:bg-surface-container text-primary font-label-md text-xs font-semibold transition-all border border-outline-variant/30 active:scale-95 cursor-pointer"
 >
 Học thứ khác (Khám phá)
 </button>
 <button
 onClick={() => navigate('/home')}
 className="w-full py-3 rounded-full text-on-surface-variant hover:text-on-surface text-xs font-medium transition-colors cursor-pointer"
 >
 Để sau (Về trang chủ)
 </button>
 </div>
 </div>
 )}
 </main>
 </div>
 );
}
