import React from 'react';
import { useNavigate } from 'react-router';

export function EmptyHomeScreen() {
 const navigate = useNavigate();
 return (
 <div className="bg-background text-on-background min-h-full flex flex-col font-body-md antialiased pb-[80px] pt-[72px]">
 <header className="sticky top-0 w-full z-50 bg-background/80 backdrop-blur-xl">
 <div className="flex justify-between items-center px-gutter py-sm max-w-7xl mx-auto w-full h-[72px]">
 <button className="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 duration-200 p-2">
 <span className="material-symbols-outlined text-[24px]">waves</span>
 </button>
 <h1 className="font-display-lg-mobile text-display-lg-mobile font-bold text-primary tracking-tighter absolute left-1/2 -translate-x-1/2">RIVER</h1>
 <button className="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 duration-200 p-2">
 <span className="material-symbols-outlined text-[24px]">notifications</span>
 </button>
 </div>
 </header>
 <main className="flex-grow flex flex-col items-center justify-center p-gutter max-w-7xl mx-auto w-full">
 <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto mt-12 text-center">
 <div className="w-48 h-48 mb-8 relative flex items-center justify-center">
 <div className="absolute inset-0 bg-primary-container/20 rounded-full blur-3xl"></div>
 <div className="bg-surface-container rounded-full w-32 h-32 flex items-center justify-center shadow-[0_8px_32px_rgba(152,144,232,0.12)] relative z-10">
 <span className="material-symbols-outlined text-[64px] text-primary" style={{ fontVariationSettings:"'FILL' 0, 'wght' 200" }}>calendar_today</span>
 <div className="absolute -top-4 -right-4 w-8 h-8 bg-secondary-container rounded-full flex items-center justify-center opacity-80">
 <span className="material-symbols-outlined text-[16px] text-secondary">arrow_back_ios_new</span>
 </div>
 </div>
 </div>
 <h2 className="font-headline-md text-headline-md-mobile text-on-surface mb-3">Chưa có luồng học cho hôm nay.</h2>
 <p className="font-body-md text-body-md text-on-surface-variant mb-10 max-w-md">Bạn đang có một ngày trống rỗng. Hãy bắt đầu lên kế hoạch để giữ đà học tập.</p>
 <div className="flex flex-col w-full gap-4">
 <button onClick={() => navigate('/planner/setup')} className="w-full bg-primary hover:bg-surface-tint text-on-primary font-label-md text-label-md py-4 px-6 rounded-full shadow-[0_4px_12px_rgba(91,83,167,0.2)] transition-all active:scale-[0.98] flex items-center justify-center gap-2">
 <span className="material-symbols-outlined text-[20px]">add</span> Tạo luồng học
 </button>
 <button onClick={() => navigate('/explore')} className="w-full bg-surface-container-low hover:bg-surface-container text-primary font-label-md text-label-md py-4 px-6 rounded-full transition-all active:scale-[0.98] flex items-center justify-center gap-2 border border-outline-variant/30">
 <span className="material-symbols-outlined text-[20px]">explore</span> Khám phá
 </button>
 </div>
 </div>
 </main>
 </div>
 );
}

export function RestDayHomeScreen() {
 const navigate = useNavigate();
 return (
 <div className="bg-surface text-on-surface antialiased min-h-full flex flex-col pb-[80px]">
 <header className="sticky top-0 w-full z-50 bg-background/80 backdrop-blur-xl">
 <div className="flex justify-between items-center px-gutter py-sm max-w-7xl mx-auto w-full">
 <button onClick={() => navigate('/home')} className="hover:opacity-80 transition-opacity active:scale-95 duration-200">
 <span className="material-symbols-outlined text-primary font-headline-md">waves</span>
 </button>
 <h1 className="font-display-lg-mobile font-bold text-primary tracking-tighter">RIVER</h1>
 <button onClick={() => navigate('/profile/notifications')} className="hover:opacity-80 transition-opacity active:scale-95 duration-200 text-on-surface-variant">
 <span className="material-symbols-outlined font-headline-md">notifications</span>
 </button>
 </div>
 </header>
 <main className="flex-grow pt-[80px] pb-xl flex flex-col items-center justify-center px-gutter">
 <div className="max-w-3xl w-full mx-auto flex flex-col items-center text-center space-y-xl">
 <div className="relative w-48 h-48 flex items-center justify-center mb-lg">
 <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full"></div>
 <svg className="w-full h-full text-surface-container-highest" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
 <path d="M47.7,-57.2C59.9,-46.6,66.6,-28.5,69.5,-9.7C72.4,9.1,71.5,28.5,61.9,43.3C52.3,58.1,34.1,68.2,14.6,71.5C-4.9,74.8,-25.7,71.3,-41.8,60.1C-57.9,48.9,-69.3,30.1,-73.2,9.8C-77.1,-10.5,-73.5,-32.3,-61,-44.6C-48.5,-56.9,-24.3,-59.7,-3.6,-55.4C17.1,-51.1,34.2,-39.7,47.7,-57.2Z" fill="currentColor" transform="translate(100 100)"></path>
 <path d="M35.4,-44.1C45.3,-33.5,52.4,-20.9,56.3,-7.2C60.2,6.5,60.9,21.3,53.4,32C45.9,42.7,30.2,49.3,13.6,52.4C-3,55.5,-20.5,55,-35.1,47C-49.7,39,-61.4,23.5,-64.1,6.5C-66.8,-10.5,-60.5,-29,-48.5,-40.4C-36.5,-51.8,-18.3,-56.1,-2.4,-53.2C13.5,-50.3,27,-40.2,35.4,-44.1Z" fill="#9890e8" opacity="0.3" transform="translate(100 100) scale(0.8)"></path>
 </svg>
 </div>
 <div className="space-y-sm">
 <h2 className="font-headline-lg text-headline-lg-mobile text-primary">Hôm nay nghỉ cũng được.</h2>
 <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mx-auto">Những gì bạn đã học vẫn ở đây.</p>
 </div>
 <div 
 onClick={() => navigate('/personal-time')}
 className="mt-xl w-full max-w-md bg-surface-container-low hover:bg-surface-container rounded-2xl p-md shadow-ambient border border-surface-container-high flex items-center justify-between cursor-pointer transition-all active:scale-[0.98]"
 >
 <div className="flex items-center space-x-md">
 <div className="w-10 h-10 rounded-xl bg-primary-container/30 flex items-center justify-center text-primary">
 <span className="material-symbols-outlined">self_improvement</span>
 </div>
 <div className="text-left">
 <div className="font-label-md text-label-md text-on-surface font-bold">Dành thời gian cho bản thân</div>
 <div className="font-body-md text-xs text-on-surface-variant">Âm thanh êm dịu, quan sát nhẹ nhàng</div>
 </div>
 </div>
 <span className="material-symbols-outlined text-primary text-xl">arrow_forward</span>
 </div>
 </div>
 </main>
 </div>
 );
}

export function LowEnergyHomeScreen() {
 const navigate = useNavigate();
 return (
 <div className="bg-background text-on-background min-h-full flex flex-col font-body-md relative overflow-hidden pb-[80px]">
 <div className="absolute inset-0 pointer-events-none -z-10">
 <div className="subtle-wash"></div>
 </div>
 <header className="sticky top-0 w-full z-50 bg-background/80 backdrop-blur-xl">
 <div className="flex justify-between items-center px-gutter py-sm max-w-7xl mx-auto w-full">
 <button onClick={() => navigate('/home')} className="hover:opacity-80 transition-opacity active:scale-95 duration-200">
 <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 </button>
 <h1 className="font-display-lg-mobile text-display-lg-mobile font-bold text-primary tracking-tighter">RIVER</h1>
 <button onClick={() => navigate('/profile/notifications')} className="hover:opacity-80 transition-opacity active:scale-95 duration-200">
 <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>notifications</span>
 </button>
 </div>
 </header>
 <main className="flex-grow flex flex-col justify-center items-center px-gutter pt-[80px] pb-xl max-w-3xl mx-auto w-full z-10 text-center space-y-xl">
 <div className="space-y-sm">
 <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-background">Không sao.</h2>
 <p className="font-body-lg text-body-lg text-on-surface-variant">Hôm nay mình học nhẹ một chút hoặc cho bản thân nghỉ ngơi.</p>
 </div>
 <div className="grid grid-cols-1 gap-gutter w-full">
 <button onClick={() => navigate('/personal-time')} className="bg-primary-container/20 border border-primary/30 rounded-2xl p-lg flex flex-col items-center justify-center space-y-sm hover:bg-primary-container/30 transition-all duration-200 group active:scale-[0.98] shadow-ambient cursor-pointer">
 <div className="bg-primary text-white p-sm rounded-xl group-hover:scale-105 transition-transform">
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 1" }}>self_improvement</span>
 </div>
 <span className="font-label-md text-label-md text-on-surface font-bold">Dành thời gian cho bản thân</span>
 <span className="text-[11px] text-on-surface-variant">Khoảng nghỉ 2-5 phút không áp lực</span>
 </button>
 <button onClick={() => navigate('/lesson/demo-math')} className="bg-surface-container-lowest border border-surface-variant rounded-2xl p-lg flex flex-col items-center justify-center space-y-sm hover:shadow-sm transition-shadow duration-200 group active:scale-[0.98] cursor-pointer">
 <div className="bg-secondary-container text-on-secondary-container p-sm rounded-xl group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors">
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 1" }}>timer</span>
 </div>
 <span className="font-label-md text-label-md text-on-surface font-bold">Thử một thử thách 3 phút</span>
 <span className="text-[11px] text-on-surface-variant">Một câu hỏi nhanh thú vị</span>
 </button>
 <button onClick={() => navigate('/explore')} className="bg-surface-container-lowest border border-surface-variant rounded-2xl p-lg flex flex-col items-center justify-center space-y-sm hover:shadow-sm transition-shadow duration-200 group active:scale-[0.98] cursor-pointer">
 <div className="bg-primary-fixed text-on-primary-fixed p-sm rounded-xl group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors">
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 1" }}>lightbulb</span>
 </div>
 <span className="font-label-md text-label-md text-on-surface font-bold">Xem một điều thú vị</span>
 <span className="text-[11px] text-on-surface-variant">Đọc kiến thức mở rộng</span>
 </button>
 <button onClick={() => navigate('/home/rest')} className="bg-surface-container-lowest border border-surface-variant rounded-2xl p-lg flex flex-col items-center justify-center space-y-sm hover:shadow-sm transition-shadow duration-200 group active:scale-[0.98] cursor-pointer">
 <div className="bg-surface-container-high text-on-surface-variant p-sm rounded-xl group-hover:bg-surface-variant transition-colors">
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 1" }}>bedtime</span>
 </div>
 <span className="font-label-md text-label-md text-on-surface font-bold">Nghỉ ngơi hoàn toàn</span>
 <span className="text-[11px] text-on-surface-variant">Giữ nguyên chuỗi học tập</span>
 </button>
 </div>
 </main>
 </div>
 );
}
