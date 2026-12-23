import React from 'react';
import { useNavigate } from 'react-router';

export default function EmptyStateScreen() {
 const navigate = useNavigate();

 return (
 <div className="bg-background text-on-background antialiased min-h-full flex flex-col font-body-md selection:bg-primary-container selection:text-on-primary-container pb-[80px]">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm transition-all duration-300">
 <div className="flex justify-between items-center px-container-margin h-16 w-full max-w-[1280px] mx-auto">
 <button 
 onClick={() => navigate('/home')}
 className="text-on-surface-variant hover:bg-primary-container/20 transition-colors active:scale-95 duration-200 p-2 rounded-full flex items-center justify-center"
 >
 <span className="material-symbols-outlined text-[24px]">waves</span>
 </button>
 <h1 className="font-headline-md text-headline-md font-bold text-primary tracking-tight">RIVER</h1>
 <div className="w-10"></div>
 </div>
 </header>

 {/* Main Content (Empty State) */}
 <main className="flex-grow flex flex-col items-center justify-center pt-24 pb-20 px-container-margin max-w-[1280px] mx-auto w-full relative overflow-hidden">
 {/* Abstract Water Drop Shape (CSS) */}
 <div className="relative w-64 h-64 mb-xl flex items-center justify-center animate-[float_6s_ease-in-out_infinite]">
 <div className="absolute inset-0 bg-primary-container/20 rounded-full blur-3xl mix-blend-multiply"></div>
 <div className="w-40 h-40 bg-gradient-to-br from-surface-container-high to-surface-container rounded-[40%_60%_70%_30%/40%_50%_60%_50%] shadow-[inset_10px_10px_20px_rgba(255,255,255,0.5),10px_10px_30px_rgba(152,144,232,0.1)] relative z-10 animate-[morph_8s_ease-in-out_infinite]"></div>
 {/* Tiny playful droplet accents */}
 <div className="absolute top-4 right-8 w-4 h-4 bg-primary-fixed-dim rounded-full blur-sm opacity-60"></div>
 <div className="absolute bottom-8 left-10 w-6 h-6 bg-secondary-container rounded-full blur-md opacity-40"></div>
 </div>

 {/* Text Content */}
 <div className="text-center max-w-md mx-auto z-10">
 <h2 className="font-headline-md text-headline-md text-on-surface mb-2 font-bold">Chưa có gì ở đây.</h2>
 <p className="font-body-md text-body-md text-on-surface-variant mb-8">Thử khám phá một chủ đề nhé.</p>

 {/* CTA Button */}
 <button 
 onClick={() => navigate('/explore')}
 className="inline-flex items-center justify-center px-8 py-3.5 bg-primary text-on-primary font-label-md text-label-md rounded-full hover:bg-primary-container hover:text-on-primary-container transition-all duration-300 shadow-[0_4px_14px_0_rgba(91,83,167,0.39)] hover:shadow-[0_6px_20px_rgba(91,83,167,0.23)] active:scale-95 group"
 >
 <span>Khám phá</span>
 <span className="material-symbols-outlined ml-2 text-[18px] group-hover:translate-x-1 transition-transform duration-300">arrow_forward</span>
 </button>
 </div>
 </main>
 <style>{`
 @keyframes float {
 0% { transform: translateY(0px); }
 50% { transform: translateY(-15px); }
 100% { transform: translateY(0px); }
 }
 @keyframes morph {
 0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
 34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
 67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
 100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
 }
 `}</style>
 </div>
 );
}
