import React, { useState } from 'react';
import { useNavigate } from 'react-router';

export default function LearningModeScreen() {
 const navigate = useNavigate();
 const [selectedMode, setSelectedMode] = useState<string | null>(null);

 const handleStart = () => {
 // Pass selected mode via state. The lesson currently renders in 'read' mode
 // (text-based activities). Other modes are not yet distinct lesson experiences.
 navigate('/lesson/demo-math', { state: { learningMode: selectedMode } });
 };

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col relative pb-[100px] pt-[72px] antialiased">
 <header className="sticky top-0 w-full z-50 bg-background/80 backdrop-blur-xl flex justify-between items-center px-gutter py-sm max-w-[1280px] mx-auto h-[72px]">
 <button onClick={() => navigate(-1)} className="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 duration-200 p-2">
 <span className="material-symbols-outlined text-[28px]">arrow_back</span>
 </button>
 <h1 className="font-display-lg-mobile font-bold text-primary tracking-tighter absolute left-1/2 -translate-x-1/2">RIVER</h1>
 <div className="w-12"></div>
 </header>

 <main className="flex-1 w-full max-w-4xl mx-auto px-gutter py-xl flex flex-col items-center">
 <div className="text-center mb-12 max-w-2xl w-full">
 <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-background mb-4">Bạn muốn học phần này theo cách nào?</h2>
 <p className="font-body-md text-body-md text-on-surface-variant">Chọn một phương thức phù hợp với phong cách học tập của bạn.</p>
 </div>

 <div className="w-full grid grid-cols-1 gap-8 mb-24">
 <div className="flex flex-col space-y-4">
 <div className="flex items-center space-x-2 mb-2">
 <span className="material-symbols-outlined text-secondary text-[20px]">input</span>
 <h3 className="font-label-md text-label-md text-secondary uppercase tracking-wider font-semibold">Tiếp nhận</h3>
 </div>
 <div className="grid grid-cols-1 gap-4">
 <ModeOption id="read" icon="menu_book" title="Đọc" desc="Học qua tài liệu văn bản chuyên sâu." color="secondary" selected={selectedMode === 'read'} onSelect={() => setSelectedMode('read')} />
 <ModeOption id="watch" icon="play_circle" title="Xem" desc="Tiếp thu kiến thức qua bài giảng video trực quan." color="primary" selected={selectedMode === 'watch'} onSelect={() => setSelectedMode('watch')} />
 <ModeOption id="listen" icon="headphones" title="Nghe" desc="Podcast và bài giảng audio để học mọi lúc." color="secondary" selected={selectedMode === 'listen'} onSelect={() => setSelectedMode('listen')} />
 </div>
 </div>

 <div className="flex flex-col space-y-4">
 <div className="flex items-center space-x-2 mb-2">
 <span className="material-symbols-outlined text-secondary text-[20px]">model_training</span>
 <h3 className="font-label-md text-label-md text-secondary uppercase tracking-wider font-semibold">Thực hành</h3>
 </div>
 <div className="grid grid-cols-2 gap-4">
 <ModeOptionSmall id="play" icon="sports_esports" title="Chơi" desc="Gamification" selected={selectedMode === 'play'} onSelect={() => setSelectedMode('play')} />
 <ModeOptionSmall id="explore" icon="explore" title="Khám phá" desc="Tự do tìm hiểu" selected={selectedMode === 'explore'} onSelect={() => setSelectedMode('explore')} />
 <ModeOptionSmall id="chat" icon="forum" title="Trò chuyện" desc="Thảo luận AI" selected={selectedMode === 'chat'} onSelect={() => setSelectedMode('chat')} />
 <ModeOptionSmall id="challenge" icon="emoji_events" title="Thử thách" desc="Bài tập khó" selected={selectedMode === 'challenge'} onSelect={() => setSelectedMode('challenge')} />
 </div>
 </div>
 </div>

 <div className="fixed bottom-24 right-8 z-40">
 <button onClick={handleStart} disabled={!selectedMode} className={`rounded-full px-8 py-4 flex items-center justify-center space-x-2 shadow-lg transition-transform duration-200 ${selectedMode ? 'bg-primary text-on-primary hover:bg-primary/90 active:scale-95 shadow-primary/30' : 'bg-surface-variant text-on-surface-variant opacity-70 cursor-not-allowed'}`}>
 <span className="font-label-md text-label-md font-bold tracking-wide">BẮT ĐẦU</span>
 <span className="material-symbols-outlined">arrow_forward</span>
 </button>
 </div>
 </main>
 </div>
 );
}

function ModeOption({ id, icon, title, desc, color, selected, onSelect }: any) {
 return (
 <button onClick={onSelect} className={`group relative overflow-hidden rounded-2xl p-6 text-left transition-all duration-300 shadow-[0_4px_24px_0_rgba(152,144,232,0.08)] hover:-translate-y-1 focus:outline-none ${selected ? `bg-${color}-container/10 border border-${color}-container ring-2 ring-${color}/30` : 'bg-surface-container-lowest hover:shadow-lg'}`}>
 {selected && <div className={`absolute inset-0 bg-${color}/5 opacity-10`}></div>}
 <div className="relative z-10 flex items-start justify-between">
 <div className={`flex items-center justify-center w-12 h-12 rounded-full mb-4 ${selected ? `bg-${color} text-on-${color} shadow-md` : `bg-${color}-container text-on-${color}-container`}`}>
 <span className="material-symbols-outlined" style={{ fontVariationSettings: selected ?"'FILL' 1" :"'FILL' 0" }}>{icon}</span>
 </div>
 <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selected ? `border-${color} bg-${color}` : 'border-outline-variant group-hover:border-primary'}`}>
 {selected && <div className="w-2.5 h-2.5 rounded-full bg-white"></div>}
 </div>
 </div>
 <h4 className={`relative z-10 font-headline-md text-headline-md mb-2 ${selected ? `text-${color} font-bold` : 'text-on-background'}`}>{title}</h4>
 <p className="relative z-10 font-body-md text-body-md text-on-surface-variant">{desc}</p>
 </button>
 );
}

function ModeOptionSmall({ id, icon, title, desc, selected, onSelect }: any) {
 return (
 <button onClick={onSelect} className={`group relative overflow-hidden rounded-2xl p-5 text-center flex flex-col items-center transition-all duration-300 shadow-[0_4px_24px_0_rgba(152,144,232,0.08)] hover:-translate-y-1 focus:outline-none ${selected ? 'bg-primary-container/10 border border-primary-container ring-2 ring-primary/30' : 'bg-surface-container-lowest hover:shadow-lg'}`}>
 <div className="absolute top-4 right-4">
 <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${selected ? 'border-primary bg-primary' : 'border-outline-variant group-hover:border-primary'}`}>
 {selected && <div className="w-2 h-2 rounded-full bg-white"></div>}
 </div>
 </div>
 <div className={`flex items-center justify-center w-14 h-14 rounded-full mb-4 mt-2 ${selected ? 'bg-primary text-on-primary' : 'bg-tertiary-container text-on-tertiary-container'}`}>
 <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: selected ?"'FILL' 1" :"'FILL' 0" }}>{icon}</span>
 </div>
 <h4 className={`font-body-lg text-body-lg font-semibold mb-1 ${selected ? 'text-primary' : 'text-on-background'}`}>{title}</h4>
 <p className="font-label-md text-label-md text-on-surface-variant line-clamp-2">{desc}</p>
 </button>
 );
}
