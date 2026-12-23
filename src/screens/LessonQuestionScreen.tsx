import React, { useState } from 'react';

export default function LessonQuestionScreen({ lesson, question, onAnswer, onHint, onClose }: any) {
 const [answer, setAnswer] = useState('');
 const [selectedOption, setSelectedOption] = useState<number | null>(null);

 const handleSubmit = () => {
 if (question.options && question.options.length > 0 && selectedOption !== null) {
 onAnswer(question.options[selectedOption]);
 } else {
 onAnswer(answer);
 }
 };

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col antialiased">
 <header className="flex items-center justify-between px-gutter py-sm w-full z-50 sticky top-0 bg-background/80 backdrop-blur-md">
 <button onClick={onClose} aria-label="Close" className="p-2 rounded-full hover:bg-surface-variant transition-colors text-on-surface-variant">
 <span className="material-symbols-outlined">close</span>
 </button>
 <div className="flex-1 mx-4 max-w-md">
 <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden flex items-center relative">
 <div className="h-full bg-primary rounded-full transition-all duration-500 w-2/4"></div>
 <div className="absolute right-1/2 translate-x-1/2">
 <span className="material-symbols-outlined text-primary text-[12px] drop-shadow-sm" style={{ fontVariationSettings:"'FILL' 1" }}>star</span>
 </div>
 </div>
 </div>
 <div className="w-10"></div>
 </header>

 <main className="flex-1 flex flex-col items-center justify-center px-gutter py-xl max-w-2xl mx-auto w-full">
 <div className="w-full text-center space-y-6">
 <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">Thử nhé.</h1>
 <p className="font-body-lg text-body-lg text-on-surface-variant whitespace-pre-wrap leading-relaxed">
 {question.question}
 </p>

 {question.options && question.options.length > 0 ? (
 <div className="grid grid-cols-1 gap-md mt-lg max-w-lg mx-auto w-full">
 {question.options.map((opt: string, idx: number) => {
 const isSel = selectedOption === idx;
 return (
 <button
 key={idx}
 type="button"
 onClick={() => {
 setSelectedOption(idx);
 setAnswer(opt);
 }}
 className={`p-4 rounded-2xl border text-left font-body-lg flex items-center justify-between transition-all ${
 isSel
 ? 'bg-primary-container border-primary text-on-primary-container font-semibold shadow-sm scale-[1.02]'
 : 'bg-surface-container-low border-surface-variant text-on-surface hover:bg-surface-container'
 }`}
 >
 <span>{opt}</span>
 <span
 className={`material-symbols-outlined text-[20px] ${
 isSel ? 'text-primary' : 'text-transparent'
 }`}
 style={{ fontVariationSettings:"'FILL' 1" }}
 >
 check_circle
 </span>
 </button>
 );
 })}
 </div>
 ) : (
 <div className="mt-xl w-full max-w-sm mx-auto">
 <input 
 autoFocus 
 type="text" 
 value={answer}
 onChange={(e) => setAnswer(e.target.value)}
 className="w-full text-center font-stat-number text-stat-number py-4 px-6 rounded-xl border border-primary-fixed-dim bg-surface focus:outline-none focus:ring-4 focus:ring-primary-container/30 focus:border-primary transition-all duration-300 text-on-surface" 
 placeholder="Nhập..." 
 />
 </div>
 )}
 </div>
 </main>

 <footer className="w-full px-gutter py-lg flex flex-col justify-center items-center gap-4 max-w-2xl mx-auto pb-safe">
 <button
 onClick={handleSubmit}
 className="w-full flex-1 bg-primary text-on-primary py-4 px-8 rounded-xl font-label-md text-label-md shadow-[0_4px_12px_rgba(152,144,232,0.15)] hover:opacity-90 active:scale-95 transition-all duration-200"
 >
 Kiểm tra
 </button>
 <button
 onClick={onHint}
 className="w-full flex-1 bg-surface-container text-primary py-4 px-8 rounded-xl font-label-md text-label-md hover:bg-surface-variant active:scale-95 transition-all duration-200"
 >
 Xem gợi ý
 </button>
 </footer>
 </div>
 );
}
