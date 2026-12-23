import React from 'react';
import { useNavigate } from 'react-router';

export default function LessonIntroScreen({ lesson, onStart, onChangeMode, onClose }: any) {
 return (
 <div className="bg-background text-on-background min-h-full flex flex-col font-body-md overflow-x-hidden antialiased">
 <header className="flex items-center justify-between p-gutter">
 <button onClick={onClose} aria-label="Close" className="p-2 rounded-full hover:bg-surface-variant transition-colors duration-200">
 <span className="material-symbols-outlined text-on-surface">close</span>
 </button>
 <div className="font-label-md text-label-md text-on-surface-variant flex items-center gap-2">
 <span className="material-symbols-outlined text-[18px]">timer</span>
 <span>{lesson.estimatedMinutes} phút</span>
 </div>
 </header>

 <main className="flex-1 flex flex-col items-center justify-center p-gutter max-w-lg mx-auto w-full">
 <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
 <div className="absolute inset-0 bg-primary-container/20 rounded-full blur-3xl"></div>
 <div className="relative z-10 bg-surface-container-low rounded-3xl p-6 shadow-sm border border-outline-variant/30 flex items-center justify-center w-full h-full">
 <span className="material-symbols-outlined text-[64px] text-primary">pie_chart</span>
 </div>
 <div className="absolute -top-4 -right-2 text-primary animate-bounce">
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 1" }}>stars</span>
 </div>
 </div>

 <div className="text-center mb-6">
 <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-md text-label-md mb-4 shadow-sm">
 <span className="material-symbols-outlined text-[16px] mr-1.5">local_fire_department</span>
 THỬ THÁCH
 </div>
 <h1 className="font-display-lg-mobile text-display-lg-mobile text-primary mb-2 tracking-tight uppercase">
 {lesson.subject}
 </h1>
 </div>

 <div className="w-full bg-surface-container-lowest rounded-xl p-6 shadow-[0_4px_24px_rgba(152,144,232,0.06)] border border-surface-variant mb-12">
 <h2 className="font-headline-md text-headline-md text-on-surface mb-3 flex items-center gap-2">
 <span className="material-symbols-outlined text-primary">target</span>
 Mục tiêu bài học
 </h2>
 <p className="font-body-lg text-body-lg text-on-surface-variant">
 {lesson.title}
 </p>
 </div>

 <div className="w-full flex flex-col gap-4 mt-auto">
 <button onClick={onStart} className="w-full py-4 px-6 rounded-full bg-primary text-on-primary font-label-md text-label-md hover:bg-primary/90 active:scale-95 transition-all duration-200 shadow-sm flex justify-center items-center gap-2">
 Bắt đầu
 <span className="material-symbols-outlined">arrow_forward</span>
 </button>
 <button onClick={onChangeMode} className="w-full py-4 px-6 rounded-full bg-surface-container text-primary font-label-md text-label-md hover:bg-surface-variant active:scale-95 transition-all duration-200">
 Đổi cách học
 </button>
 </div>
 </main>
 </div>
 );
}
