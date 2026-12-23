import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';

export default function AdjustingFlowLoadingScreen() {
 const navigate = useNavigate();

 useEffect(() => {
 const timer = setTimeout(() => {
 navigate('/home');
 }, 4000);
 return () => clearTimeout(timer);
 }, [navigate]);

 return (
 <div className="min-h-full flex flex-col items-center justify-center p-gutter antialiased" style={{ background: 'linear-gradient(135deg, #fcf8ff 0%, #f0d9ec 50%, #f0ecfb 100%)', backgroundSize: '200% 200%', animation: 'gradientMove 8s ease infinite' }}>
 <div className="relative w-64 h-64 mb-xl flex items-center justify-center">
 <svg className="absolute inset-0 w-full h-full" fill="none" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
 <path d="M10,100 Q50,150 100,100 T190,100" fill="transparent" stroke="#9890e8" strokeLinecap="round" strokeWidth="4" style={{ strokeDasharray: 1000, strokeDashoffset: 1000, animation: 'drawLine 4s ease-in-out infinite alternate' }}></path>
 <path d="M10,80 Q70,20 120,80 T190,80" fill="transparent" stroke="#d6c0d3" strokeLinecap="round" strokeWidth="2" style={{ strokeDasharray: 1000, strokeDashoffset: 1000, animation: 'drawLine 4s ease-in-out infinite alternate', animationDelay: '1s' }}></path>
 <path d="M10,120 Q30,180 90,120 T190,120" fill="transparent" stroke="#c6bfff" strokeLinecap="round" strokeWidth="3" style={{ strokeDasharray: 1000, strokeDashoffset: 1000, animation: 'drawLine 4s ease-in-out infinite alternate', animationDelay: '0.5s' }}></path>
 </svg>
 <div className="relative z-10 bg-gradient-to-tr from-primary to-primary-container w-12 h-12 rounded-full shadow-[0_4px_24px_rgba(152,144,232,0.4)] flex items-center justify-center" style={{ borderRadius: '50% 50% 50% 5% / 50% 50% 50% 5%', transform: 'rotate(-45deg)', animation: 'floatDroplet 3s ease-in-out infinite' }}>
 <div className="w-4 h-4 bg-white/30 rounded-full absolute top-2 right-2 blur-[2px]"></div>
 </div>
 </div>

 <div className="text-center max-w-md mx-auto">
 <h1 className="font-headline-md text-headline-md text-on-surface mb-sm" style={{ animation: 'pulseText 2s ease-in-out infinite' }}>
 Đang điều chỉnh luồng học của bạn…
 </h1>
 <p className="font-body-md text-body-md text-on-surface-variant">
 Chờ một chút, chúng tôi đang chuẩn bị lộ trình tốt nhất cho bạn.
 </p>
 </div>

 <style>{`
 @keyframes gradientMove { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
 @keyframes floatDroplet { 0%, 100% { transform: translateY(0) scale(1) rotate(-45deg); } 50% { transform: translateY(-20px) scale(1.1) rotate(-45deg); } }
 @keyframes drawLine { from { stroke-dashoffset: 1000; } to { stroke-dashoffset: 0; } }
 @keyframes pulseText { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
 `}</style>
 </div>
 );
}
