import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';

export default function PreparingLoadingScreen() {
 const navigate = useNavigate();

 useEffect(() => {
 // Optional timer to auto-transition or simulate loading
 const timer = setTimeout(() => {
 // Keep on screen unless user navigates or after demo
 }, 4000);
 return () => clearTimeout(timer);
 }, [navigate]);

 return (
 <div className="bg-surface-container-lowest text-on-surface h-full w-full overflow-hidden flex flex-col items-center justify-center font-body-md antialiased relative selection:bg-primary-container">
 {/* Ambient background layer for absolute minimal depth */}
 <div className="absolute inset-0 bg-gradient-to-b from-surface-container-lowest via-surface-container-low/30 to-surface-container-lowest pointer-events-none z-0"></div>

 {/* Main Content Canvas */}
 <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-sm px-container-margin">
 {/* Visual Component: Abstract Droplet and Wave */}
 <div className="relative flex flex-col items-center justify-center w-48 h-48 mb-xl">
 {/* Pulsing abstract droplet form */}
 <div className="w-16 h-16 rounded-full bg-primary-container blur-sm opacity-80 animate-pulse absolute mb-8"></div>
 <div className="w-12 h-12 rounded-full bg-primary opacity-90 animate-pulse absolute mb-8 drop-shadow-[0_4px_16px_rgba(152,144,232,0.3)]"></div>

 {/* Minimal RIVER line (wave) */}
 <div className="absolute bottom-4 w-full h-[2px] overflow-hidden rounded-full">
 <div className="w-[200%] h-full flex animate-[wave_2s_linear_infinite] bg-gradient-to-r from-transparent via-primary-fixed to-transparent opacity-60">
 <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-primary to-transparent"></div>
 <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-primary to-transparent"></div>
 </div>
 </div>
 <div className="absolute bottom-4 w-full h-[1px] bg-outline-variant/30 rounded-full"></div>
 </div>

 {/* Typography: Intelligent, understated */}
 <h1 
 className="font-headline-lg text-headline-lg text-primary tracking-tight mb-sm opacity-90 cursor-pointer font-bold"
 onClick={() => navigate('/home')}
 >
 RIVER
 </h1>
 <p className="font-body-lg text-body-lg text-on-surface-variant animate-pulse">Đang chuẩn bị…</p>
 </div>

 <style>{`
 @keyframes wave {
 0% { transform: translateX(0); }
 100% { transform: translateX(-50%); }
 }
 `}</style>
 </div>
 );
}
