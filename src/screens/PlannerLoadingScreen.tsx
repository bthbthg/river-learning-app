import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

export default function PlannerLoadingScreen() {
 const navigate = useNavigate();
 const [message, setMessage] = useState("Đang xếp một luồng học vừa với tuần này…");
 
 useEffect(() => {
 const messages = [
"Đang xếp một luồng học vừa với tuần này…",
"Phân tích thói quen học tập của bạn...",
"Đang tải tài liệu ôn tập cá nhân hóa...",
"Gần xong rồi..."
 ];
 let index = 0;
 const interval = setInterval(() => {
 index = (index + 1) % messages.length;
 setMessage(messages[index]);
 }, 2000);

 const timer = setTimeout(() => {
 navigate('/planner/schedule');
 }, 6000);

 return () => {
 clearInterval(interval);
 clearTimeout(timer);
 };
 }, [navigate]);

 return (
 <div className="bg-background min-h-full flex flex-col justify-center items-center text-on-background relative overflow-hidden antialiased">
 <div className="absolute inset-0 pointer-events-none overflow-hidden flex justify-center items-center opacity-30">
 <div className="w-[600px] h-[600px] bg-primary-container rounded-full blur-[120px] mix-blend-multiply opacity-20 absolute top-[-100px] left-[-100px] animate-pulse"></div>
 <div className="w-[500px] h-[500px] bg-secondary-container rounded-full blur-[100px] mix-blend-multiply opacity-20 absolute bottom-[-50px] right-[-50px] animate-pulse" style={{ animationDelay: '1s' }}></div>
 </div>

 <main className="relative z-10 flex flex-col items-center justify-center p-gutter w-full max-w-md mx-auto text-center">
 <div className="relative w-32 h-32 mb-xl flex items-center justify-center">
 <svg className="absolute inset-0 w-full h-full text-primary drop-shadow-sm" fill="none" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
 <circle cx="50" cy="50" r="45" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2"></circle>
 <circle cx="50" cy="50" r="45" stroke="currentColor" strokeLinecap="round" strokeWidth="3" 
 style={{ strokeDasharray: 100, strokeDashoffset: 100, animation: 'dash 2.5s ease-in-out infinite, rotate 2s linear infinite', transformOrigin: 'center' }}>
 </circle>
 </svg>
 <div className="bg-surface-container-high rounded-full w-16 h-16 flex items-center justify-center shadow-[0_4px_24px_rgba(152,144,232,0.15)] animate-pulse">
 <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings:"'FILL' 1" }}>calendar_today</span>
 </div>
 </div>

 <h1 className="font-headline-md text-headline-md-mobile text-on-background mb-sm tracking-tight">
 Đang chuẩn bị...
 </h1>
 <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[280px] mx-auto opacity-80 leading-relaxed transition-opacity duration-300">
 {message}
 </p>

 <div className="mt-12 w-48 h-1 bg-surface-container-highest rounded-full overflow-hidden relative">
 <div className="absolute top-0 left-0 h-full bg-primary rounded-full w-1/3 animate-[slide_1.5s_ease-in-out_infinite_alternate]" style={{ animation: 'slide 1.5s ease-in-out infinite alternate' }}></div>
 </div>
 </main>
 <style>{`
 @keyframes dash { 0% { stroke-dashoffset: 100; } 50% { stroke-dashoffset: 20; } 100% { stroke-dashoffset: 100; } }
 @keyframes rotate { 100% { transform: rotate(360deg); } }
 @keyframes slide { 0% { left: 0; width: 20%; } 50% { width: 50%; } 100% { left: 80%; width: 20%; } }
 `}</style>
 </div>
 );
}
