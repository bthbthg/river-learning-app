import React from 'react';
import { useNavigate } from 'react-router';

export default function SessionExpiredScreen() {
 const navigate = useNavigate();

 return (
 <div className="min-h-full flex flex-col antialiased overflow-hidden font-sans bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container relative">
 {/* Ambient Background Elements */}
 <div className="absolute -top-[100px] -right-[100px] w-[400px] h-[400px] rounded-full bg-primary-fixed-dim filter blur-[80px] opacity-30 pointer-events-none animate-pulse"></div>
 <div className="absolute -bottom-[50px] -left-[50px] w-[300px] h-[300px] rounded-full bg-secondary-container filter blur-[80px] opacity-30 pointer-events-none"></div>

 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm flex justify-between items-center px-container-margin h-16 max-w-[1280px] mx-auto left-0 right-0">
 <div 
 onClick={() => navigate('/login')}
 className="flex items-center gap-xs text-primary cursor-pointer"
 >
 <span className="material-symbols-outlined text-headline-md" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 <span className="font-headline-md text-headline-md font-bold tracking-tight">RIVER</span>
 </div>
 <div>
 {/* Empty action slot */}
 </div>
 </header>

 {/* Main Content Area */}
 <main className="flex-grow flex flex-col items-center justify-center px-container-margin relative z-10 mt-16 pb-xl">
 {/* Icon/Abstract Shape Representation of 'Expired' */}
 <div className="mb-lg relative w-32 h-32 flex items-center justify-center">
 <div className="absolute inset-0 bg-primary-container/20 rounded-full blur-xl animate-pulse"></div>
 <div className="absolute inset-4 bg-primary-container/40 rounded-full blur-md"></div>
 <div className="relative w-20 h-20 bg-surface rounded-full shadow-lg flex items-center justify-center border border-surface-variant">
 <span className="material-symbols-outlined text-5xl text-primary" style={{ fontVariationSettings:"'FILL' 0", fontWeight: 200 }}>
 hourglass_disabled
 </span>
 </div>
 </div>

 {/* Typography */}
 <div className="text-center max-w-md mx-auto mb-xl">
 <h1 className="font-display-lg-mobile text-display-lg-mobile text-on-surface mb-sm font-bold">
 Phiên đăng nhập đã hết hạn.
 </h1>
 <p className="font-body-lg text-body-lg text-on-surface-variant">
 Đăng nhập lại để tiếp tục.
 </p>
 </div>

 {/* Actions */}
 <div className="flex flex-col w-full max-w-xs gap-md">
 <button 
 onClick={() => navigate('/login')}
 className="w-full bg-primary text-on-primary font-label-md text-label-md py-4 rounded-full shadow-[0_4px_14px_rgba(91,83,167,0.25)] hover:shadow-[0_6px_20px_rgba(91,83,167,0.35)] transition-all active:scale-95 duration-200 flex justify-center items-center font-semibold cursor-pointer"
 >
 Đăng nhập
 </button>
 <button 
 onClick={() => navigate(-1)}
 className="w-full bg-surface-container-low text-primary font-label-md text-label-md py-4 rounded-full hover:bg-surface-container transition-colors active:scale-95 duration-200 border border-outline-variant/30 flex justify-center items-center font-medium cursor-pointer"
 >
 Quay lại
 </button>
 </div>
 </main>
 </div>
 );
}
