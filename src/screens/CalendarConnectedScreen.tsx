import React, { useState } from 'react';
import { useNavigate } from 'react-router';

export default function CalendarConnectedScreen() {
 const navigate = useNavigate();
 const [syncing, setSyncing] = useState(false);
 const [syncedSuccess, setSyncedSuccess] = useState(false);

 const handleSyncNow = () => {
 setSyncing(true);
 setTimeout(() => {
 setSyncing(false);
 setSyncedSuccess(true);
 setTimeout(() => setSyncedSuccess(false), 3000);
 }, 1200);
 };

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col font-sans antialiased selection:bg-primary-container selection:text-on-primary-container">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm transition-all duration-300">
 <div className="flex justify-between items-center px-container-margin h-16 w-full max-w-[1280px] mx-auto">
 <button 
 onClick={() => navigate('/profile')}
 aria-label="Go back" 
 className="text-on-surface-variant hover:bg-primary-container/20 transition-colors rounded-full p-2 active:scale-95 duration-200"
 >
 <span className="material-symbols-outlined">arrow_back</span>
 </button>
 <div 
 onClick={() => navigate('/home')}
 className="font-headline-md text-headline-md font-bold text-primary tracking-tight cursor-pointer"
 >
 RIVER
 </div>
 <div className="w-10"></div>
 </div>
 </header>

 {/* Main Content Canvas */}
 <main className="flex-grow flex items-center justify-center pt-16 px-container-margin pb-xl relative overflow-hidden">
 {/* Decorative Background Elements (Soft Modernism) */}
 <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#DFEAF7] rounded-full mix-blend-multiply filter blur-[80px] opacity-60 pointer-events-none animate-pulse"></div>
 <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#F3F1FF] rounded-full mix-blend-multiply filter blur-[80px] opacity-60 pointer-events-none"></div>

 {/* Success State Container (Glassmorphism Card) */}
 <div className="relative z-10 w-full max-w-md mx-auto bg-surface/80 backdrop-blur-xl border border-white/60 rounded-2xl p-8 flex flex-col items-center text-center shadow-[0_10px_40px_-10px_rgba(152,144,232,0.12)] transition-transform duration-500 ease-out hover:scale-[1.01]">
 
 {/* Icon Cluster */}
 <div className="relative mb-8 mt-2 group">
 <div className="absolute inset-0 bg-primary-container rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
 <div className="w-24 h-24 bg-surface-container-lowest rounded-full flex items-center justify-center shadow-md relative z-10 border border-surface-variant transition-transform duration-300 group-hover:scale-105">
 <span className="material-symbols-outlined text-primary text-[48px]" style={{ fontVariationSettings:"'FILL' 1" }}>
 calendar_month
 </span>
 {/* Success Badge */}
 <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-[#4CAF50] rounded-full border-4 border-surface-container-lowest flex items-center justify-center shadow-sm">
 <span className="material-symbols-outlined text-white text-[16px]" style={{ fontVariationSettings:"'FILL' 1" }}>
 check
 </span>
 </div>
 </div>
 </div>

 {/* Typography Content */}
 <h1 className="font-headline-lg text-headline-lg-mobile text-on-surface mb-sm font-bold">
 Đã kết nối Google Calendar.
 </h1>
 <p className="font-body-lg text-body-lg text-on-surface-variant mb-4 max-w-[280px]">
 Buổi học mới sẽ được thêm vào lịch của bạn.
 </p>
 <div className="bg-primary/5 border border-primary/20 p-3 rounded-xl mb-6 max-w-[280px] text-[10px] text-primary text-center">
 💡 Lưu ý: Hệ thống đang chạy ở chế độ mô phỏng cục bộ.
 </div>

 {syncedSuccess && (
 <div className="mb-6 px-4 py-2 bg-green-100 text-green-800 text-xs font-semibold rounded-full flex items-center gap-1.5 animate-fadeIn">
 <span className="material-symbols-outlined text-[16px]">done_all</span>
 Đã đồng bộ thành công lịch học mới nhất!
 </div>
 )}

 {/* Action Area */}
 <div className="w-full flex flex-col gap-sm">
 <button 
 onClick={handleSyncNow}
 disabled={syncing}
 className="w-full bg-primary hover:bg-primary/90 text-on-primary font-label-md text-label-md py-4 px-6 rounded-full transition-all active:scale-95 shadow-sm flex items-center justify-center gap-2 font-semibold disabled:opacity-75"
 >
 <span className={`material-symbols-outlined text-[20px] ${syncing ? 'animate-spin' : ''}`}>sync</span>
 {syncing ? 'Đang đồng bộ...' : 'Đồng bộ ngay'}
 </button>
 <button 
 onClick={() => navigate('/profile/calendar')}
 className="w-full bg-inverse-on-surface hover:bg-secondary-container text-primary font-label-md text-label-md py-4 px-6 rounded-full transition-all active:scale-95 flex items-center justify-center gap-2 font-medium"
 >
 <span className="material-symbols-outlined text-[20px]">settings</span>
 Quản lý kết nối
 </button>
 </div>
 </div>
 </main>
 </div>
 );
}
