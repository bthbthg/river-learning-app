import React from 'react';
import { useNavigate } from 'react-router';

export default function OfflineScreen() {
 const navigate = useNavigate();

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col font-sans antialiased overflow-hidden selection:bg-primary-container selection:text-on-primary-container">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm">
 <div className="flex justify-between items-center px-container-margin h-16 w-full max-w-[1280px] mx-auto">
 <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/home')}>
 <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 <span className="font-headline-md text-headline-md font-bold text-primary tracking-tight">RIVER</span>
 </div>
 </div>
 </header>

 {/* Main Content Canvas */}
 <main className="flex-grow flex flex-col items-center justify-center px-container-margin pt-28 pb-12 max-w-[800px] mx-auto text-center relative z-10 w-full">
 {/* Abstract Visual Wave with broken gap */}
 <div className="w-full h-64 relative overflow-hidden flex items-center justify-center mb-6">
 <div className="absolute w-[140%] -left-[20%] h-[2px] bg-gradient-to-r from-transparent via-primary-container to-transparent opacity-80 rotate-[-5deg] animate-[moveWave_8s_linear_infinite]" style={{ top: '30%' }}></div>
 <div className="absolute w-[140%] -left-[20%] h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-90 rotate-[2deg] animate-[moveWave_12s_linear_infinite]" style={{ top: '50%' }}></div>
 <div className="absolute w-[140%] -left-[20%] h-[2px] bg-gradient-to-r from-transparent via-primary-container to-transparent opacity-50 rotate-[-3deg] animate-[moveWave_15s_linear_infinite]" style={{ top: '70%' }}></div>
 
 {/* Broken gap */}
 <div className="absolute left-1/2 top-0 w-6 h-full bg-background transform -translate-x-1/2 rotate-12 z-10"></div>
 
 <div className="relative z-20 w-24 h-24 rounded-full bg-surface-container/60 backdrop-blur-sm flex items-center justify-center border border-outline-variant/30 shadow-sm">
 <span className="material-symbols-outlined text-outline-variant text-[56px]">wifi_off</span>
 </div>
 </div>

 {/* Typography */}
 <h1 className="font-display-lg-mobile text-display-lg-mobile text-on-surface mb-4">
 Kết nối vừa đi lang thang mất rồi.
 </h1>
 <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-[600px]">
 Bạn vẫn có thể tiếp tục với những bài đã lưu.
 </p>

 {/* Actions */}
 <div className="flex flex-col gap-4 w-full justify-center max-w-xs">
 <button 
 onClick={() => window.location.reload()}
 className="w-full px-8 py-4 bg-primary text-on-primary rounded-full font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-sm active:scale-95 duration-200"
 >
 Thử lại
 </button>
 <button 
 onClick={() => navigate('/home')}
 className="w-full px-8 py-4 bg-inverse-on-surface text-primary rounded-full font-label-md text-label-md hover:bg-surface-container-high transition-colors shadow-sm active:scale-95 duration-200 border border-outline-variant/20"
 >
 Tiếp tục offline
 </button>
 </div>
 </main>

 <style>{`
 @keyframes moveWave {
 0% { transform: translateX(0) translateY(0); }
 50% { transform: translateX(5%) translateY(10px); }
 100% { transform: translateX(0) translateY(0); }
 }
 `}</style>
 </div>
 );
}
