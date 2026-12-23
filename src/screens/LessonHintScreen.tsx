import React, { useState } from 'react';

export default function LessonHintScreen({ question, onAnswer, onSkip, onClose }: any) {
 const [answer, setAnswer] = useState('');
 const [hintsRevealed, setHintsRevealed] = useState(1);
 const hints = question.hint.split('. '); // very simple split for demo

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col antialiased">
 <header className="sticky top-0 w-full z-50 bg-background/80 backdrop-blur-xl flex justify-between items-center px-gutter py-sm max-w-7xl mx-auto">
 <button onClick={onClose} aria-label="Close lesson" className="p-2 text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 duration-200">
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 0" }}>close</span>
 </button>
 <div className="flex-1 flex justify-center">
 <div className="w-full max-w-[200px] h-2 bg-surface-container-high rounded-full overflow-hidden">
 <div className="h-full bg-primary rounded-full w-3/4 relative">
 <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 bg-secondary-fixed rounded-full shadow-[0_0_8px_rgba(152,144,232,0.5)]"></span>
 </div>
 </div>
 </div>
 <button className="p-2 text-on-surface-variant hover:opacity-80">
 <span className="material-symbols-outlined">more_vert</span>
 </button>
 </header>

 <main className="flex-1 mt-20 px-gutter pb-32 max-w-2xl mx-auto w-full flex flex-col gap-lg">
 <section className="flex flex-col gap-sm">
 <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-background">
 {question.question}
 </h1>
 </section>

 <section className="bg-surface-container-low rounded-[24px] p-lg shadow-[0_4px_24px_rgba(152,144,232,0.06)] flex flex-col gap-md relative overflow-hidden">
 <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-fixed-dim/20 rounded-full blur-2xl pointer-events-none"></div>
 <div className="flex items-center gap-sm text-primary">
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 1" }}>lightbulb</span>
 <span className="font-label-md text-label-md uppercase tracking-wider">Gợi ý từng bước</span>
 </div>
 
 <div className="flex flex-col gap-sm">
 {hints.map((h: string, i: number) => {
 if (i >= hintsRevealed) return null;
 return (
 <div key={i} className="bg-surface rounded-xl p-md border border-surface-variant/50 flex gap-md items-start shadow-[0_2px_8px_rgba(152,144,232,0.03)] opacity-100 transform translate-y-0 transition-all duration-500">
 <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-label-md text-label-md shrink-0">
 {i + 1}
 </div>
 <div className="flex-1 pt-1">
 <p className="font-body-md text-body-md text-on-surface">{h}</p>
 </div>
 </div>
 );
 })}
 
 {hintsRevealed < hints.length && (
 <button onClick={() => setHintsRevealed(r => r + 1)} className="mt-sm self-start flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant hover:bg-secondary-fixed-dim transition-colors active:scale-95">
 <span className="font-label-md text-label-md">Xem gợi ý tiếp theo</span>
 <span className="material-symbols-outlined text-sm">arrow_downward</span>
 </button>
 )}
 </div>
 </section>

 <section className="mt-auto flex flex-col gap-sm">
 <div className="relative w-full">
 <input 
 value={answer} 
 onChange={e => setAnswer(e.target.value)} 
 className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-lg py-md font-body-lg text-body-lg text-center focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-sm" 
 placeholder="Nhập câu trả lời của bạn" 
 type="text" 
 />
 </div>
 </section>
 </main>

 <footer className="fixed bottom-0 w-full bg-surface/90 backdrop-blur-md shadow-[0_-4px_24px_rgba(152,144,232,0.08)] px-gutter py-md pb-safe border-t border-surface-variant z-50">
 <div className="max-w-2xl mx-auto flex gap-md">
 <button onClick={onSkip} className="flex-1 bg-surface-container-high text-on-surface py-3 rounded-xl font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all">
 Bỏ qua
 </button>
 <button onClick={() => onAnswer(answer)} className="flex-[2] bg-primary text-on-primary py-3 rounded-xl font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all shadow-[0_4px_12px_rgba(91,83,167,0.2)]">
 Kiểm tra
 </button>
 </div>
 </footer>
 </div>
 );
}
