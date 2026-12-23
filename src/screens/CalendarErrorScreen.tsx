import React from 'react';
import { useNavigate } from 'react-router';

export default function CalendarErrorScreen() {
 const navigate = useNavigate();

 return (
 <div className="bg-surface text-on-surface antialiased min-h-full flex flex-col font-sans">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm flex justify-between items-center px-container-margin h-16 w-full max-w-[1280px] mx-auto">
 <div className="flex items-center gap-4">
 <button 
 onClick={() => navigate('/profile/calendar')}
 className="p-2 rounded-full hover:bg-primary-container/20 transition-colors"
 >
 <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 </button>
 <span 
 onClick={() => navigate('/home')}
 className="font-headline-md text-headline-md font-bold text-primary tracking-tight cursor-pointer"
 >
 RIVER
 </span>
 </div>
 <div className="w-10"></div>
 </header>

 {/* Main Content Canvas */}
 <main className="flex-1 flex flex-col items-center justify-center px-container-margin pt-24 pb-safe max-w-[1280px] mx-auto w-full">
 {/* Error State Container */}
 <div className="w-full max-w-md bg-white rounded-[24px] p-8 shadow-[0_4px_40px_-10px_rgba(91,83,167,0.08)] flex flex-col items-center text-center border border-surface-container-high/50 relative overflow-hidden animate-fadeIn">
 {/* Decorative Background Element */}
 <div className="absolute -top-24 -right-24 w-48 h-48 bg-error-container/30 rounded-full blur-3xl pointer-events-none"></div>
 <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-surface-container-high/40 rounded-full blur-3xl pointer-events-none"></div>

 {/* Stylized Icon Area */}
 <div className="relative w-32 h-32 mb-8 flex items-center justify-center">
 {/* Base Calendar Icon */}
 <div className="absolute inset-0 bg-secondary-container/40 rounded-full flex items-center justify-center scale-110"></div>
 <div className="relative w-24 h-24 bg-surface-container-high rounded-2xl shadow-sm border border-outline-variant/30 flex items-center justify-center z-10">
 <span className="material-symbols-outlined text-primary-container text-6xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 calendar_month
 </span>
 </div>
 {/* Error Mark */}
 <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-error rounded-full flex items-center justify-center z-20 shadow-md border-4 border-white">
 <span className="material-symbols-outlined text-on-error text-2xl font-bold">priority_high</span>
 </div>
 </div>

 {/* Typography Content */}
 <h1 className="font-headline-md text-headline-md text-on-surface mb-3 tracking-tight font-bold">
 Chưa kết nối được Calendar.
 </h1>
 <p className="font-body-md text-body-md text-on-surface-variant mb-10 max-w-[280px]">
 Kiểm tra quyền truy cập rồi thử lại nhé.
 </p>

 {/* Action Buttons */}
 <div className="w-full flex flex-col gap-4">
 <button 
 onClick={() => navigate('/profile/calendar')}
 className="w-full py-4 rounded-xl bg-primary text-on-primary font-label-md text-label-md transition-all hover:bg-primary/90 active:scale-[0.98] shadow-sm flex items-center justify-center gap-2 font-semibold"
 >
 <span className="material-symbols-outlined text-[20px]">refresh</span>
 Thử lại
 </button>
 <button 
 onClick={() => navigate('/profile')}
 className="w-full py-4 rounded-xl bg-surface-container-low text-primary font-label-md text-label-md transition-all hover:bg-surface-container active:scale-[0.98] font-medium"
 >
 Để sau
 </button>
 </div>
 </div>
 </main>
 </div>
 );
}
