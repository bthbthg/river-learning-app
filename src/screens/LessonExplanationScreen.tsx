import React from 'react';

export default function LessonExplanationScreen({ lesson, onNext, onClose }: any) {
 return (
 <div className="bg-background text-on-background font-body-md min-h-full flex flex-col antialiased">
 <header className="flex justify-between items-center px-gutter py-md bg-background/80 backdrop-blur-xl z-50 sticky top-0">
 <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-high text-on-surface hover:bg-surface-variant transition-colors">
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 0" }}>close</span>
 </button>
 <div className="flex-1 px-4 flex items-center justify-center">
 <div className="w-full max-w-[200px] h-2 bg-surface-variant rounded-full overflow-hidden">
 <div className="h-full bg-primary rounded-full w-1/4 shadow-[0_0_10px_rgba(152,144,232,0.5)]"></div>
 </div>
 </div>
 <div className="w-10 h-10"></div>
 </header>

 <main className="flex-1 flex flex-col px-gutter py-lg max-w-2xl mx-auto w-full">
 <div className="mb-xl text-center">
 <span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md mb-md uppercase">
 Chủ đề: {lesson.subject}
 </span>
 <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary mb-sm">
 {lesson.title}
 </h1>
 </div>

 <div className="bg-surface-container-lowest rounded-3xl p-lg shadow-[0_4px_24px_rgba(152,144,232,0.08)] mb-lg flex flex-col items-center text-center">
 <div className="w-16 h-16 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center mb-md">
 <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings:"'FILL' 1" }}>pie_chart</span>
 </div>
 <p className="font-body-lg text-body-lg text-on-surface-variant">
 {lesson.sections[0].content}
 </p>
 </div>

 <div className="bg-surface-container rounded-3xl p-lg shadow-[0_4px_24px_rgba(152,144,232,0.08)] mb-xl relative overflow-hidden">
 <div className="absolute top-0 right-0 w-32 h-32 bg-primary-fixed opacity-50 rounded-bl-full -z-10"></div>
 <h2 className="font-label-md text-label-md text-tertiary mb-sm uppercase tracking-wider">Ví dụ minh họa</h2>
 <div className="font-body-md text-on-background whitespace-pre-wrap">
 {lesson.sections[1].content}
 </div>
 </div>

 <div className="mt-auto">
 <h3 className="font-headline-md text-headline-md text-center text-on-background mb-lg">
 Thử một câu nhé.
 </h3>
 <button onClick={onNext} className="w-full bg-primary text-on-primary font-label-md text-label-md py-4 rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-sm shadow-primary/20 flex items-center justify-center gap-2">
 Bắt đầu luyện tập
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 0" }}>arrow_forward</span>
 </button>
 </div>
 </main>
 </div>
 );
}
