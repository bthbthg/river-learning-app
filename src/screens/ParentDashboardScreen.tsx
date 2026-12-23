import React from 'react';
import { useNavigate } from 'react-router';

export default function ParentDashboardScreen() {
 const navigate = useNavigate();

 return (
 <div className="bg-background text-on-background min-h-full pb-32 selection:bg-primary-container selection:text-on-primary-container font-sans antialiased">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm">
 <div className="flex justify-between items-center px-container-margin h-16 w-full max-w-[1280px] mx-auto">
 <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/home')}>
 <span aria-hidden="true" className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 <h1 className="font-headline-md text-headline-md font-bold text-primary tracking-tight">RIVER</h1>
 </div>
 <div className="flex items-center gap-4">
 <button 
 onClick={() => navigate('/profile/notifications')}
 className="p-2 rounded-full hover:bg-primary-container/20 transition-colors text-on-surface-variant active:scale-95 duration-200"
 >
 <span aria-hidden="true" className="material-symbols-outlined">notifications</span>
 </button>
 </div>
 </div>
 </header>

 {/* Main Content */}
 <main className="pt-24 px-container-margin max-w-[1280px] mx-auto">
 <div className="mb-lg">
 <h2 className="font-display-lg-mobile text-display-lg-mobile text-on-background font-bold">Tuần này</h2>
 <p className="font-body-lg text-body-lg text-on-surface-variant mt-sm">Parent Dashboard</p>
 </div>

 <div className="grid grid-cols-1 gap-gutter">
 {/* Summary Card */}
 <section className=" bg-surface-container-low rounded-xl p-lg shadow-[0_4px_24px_rgba(152,144,232,0.06)] relative overflow-hidden">
 <div className="absolute -right-16 -top-16 w-64 h-64 bg-primary-container/10 rounded-full blur-3xl"></div>
 <h3 className="font-headline-md text-headline-md text-on-surface mb-md font-bold">Tổng quan</h3>
 <div className="grid grid-cols-2 gap-md">
 <div>
 <p className="font-label-md text-label-md text-on-surface-variant mb-xs">Số buổi học</p>
 <p className="font-stat-number text-stat-number text-primary font-bold">5</p>
 </div>
 <div>
 <p className="font-label-md text-label-md text-on-surface-variant mb-xs">Thời gian học</p>
 <p className="font-stat-number text-stat-number text-primary font-bold">
 92<span className="text-headline-md font-headline-md text-on-surface-variant ml-1 font-normal">phút</span>
 </p>
 </div>
 </div>
 </section>

 {/* Goals Card */}
 <section className=" bg-surface-container-lowest rounded-xl p-lg shadow-[0_4px_24px_rgba(152,144,232,0.04)] border border-surface-variant/30">
 <h3 className="font-headline-md text-headline-md text-on-surface mb-lg font-bold">Mục tiêu học tập</h3>
 <div className="space-y-lg">
 {/* Math Goal */}
 <div>
 <div className="flex justify-between items-end mb-sm">
 <div className="flex items-center gap-2">
 <div className="w-8 h-8 rounded-full bg-primary-fixed/30 flex items-center justify-center">
 <span aria-hidden="true" className="material-symbols-outlined text-primary text-sm">calculate</span>
 </div>
 <span className="font-label-md text-label-md text-on-surface font-medium">Toán</span>
 </div>
 <span className="font-body-md text-body-md text-on-surface-variant">60 / 90m</span>
 </div>
 <div className="w-full bg-surface-variant rounded-full h-3 overflow-hidden">
 <div className="bg-primary h-3 rounded-full transition-all duration-1000 ease-out" style={{ width: '66.6%' }}></div>
 </div>
 </div>

 {/* English Goal */}
 <div>
 <div className="flex justify-between items-end mb-sm">
 <div className="flex items-center gap-2">
 <div className="w-8 h-8 rounded-full bg-secondary-fixed/30 flex items-center justify-center">
 <span aria-hidden="true" className="material-symbols-outlined text-secondary text-sm">language</span>
 </div>
 <span className="font-label-md text-label-md text-on-surface font-medium">Tiếng Anh</span>
 </div>
 <span className="font-body-md text-body-md text-on-surface-variant">35 / 45m</span>
 </div>
 <div className="w-full bg-surface-variant rounded-full h-3 overflow-hidden">
 <div className="bg-secondary h-3 rounded-full transition-all duration-1000 ease-out" style={{ width: '77.7%' }}></div>
 </div>
 </div>
 </div>
 </section>

 {/* Skills & Contract */}
 <div className=" flex flex-col gap-gutter">
 {/* Skills Spotlight */}
 <section 
 onClick={() => navigate('/skills')}
 className="bg-surface-container-low rounded-xl p-lg shadow-[0_4px_24px_rgba(152,144,232,0.04)] cursor-pointer hover:bg-surface-container transition-colors"
 >
 <h3 className="font-headline-md text-headline-md text-on-surface mb-md font-bold">Kỹ năng nổi bật</h3>
 <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg border border-surface-variant/50">
 <span className="font-body-md text-body-md text-on-surface font-medium">Phần trăm</span>
 <div className="flex items-center gap-2">
 <div className="w-16 bg-surface-variant rounded-full h-2 overflow-hidden">
 <div className="bg-tertiary h-2 rounded-full" style={{ width: '72%' }}></div>
 </div>
 <span className="font-label-md text-label-md text-tertiary font-bold">72%</span>
 </div>
 </div>
 </section>

 {/* Reward Contract */}
 <section 
 onClick={() => navigate('/parent-contract')}
 className="bg-surface-container-lowest rounded-xl p-lg shadow-[0_4px_24px_rgba(152,144,232,0.04)] border border-surface-variant/30 flex-1 flex flex-col justify-center cursor-pointer hover:border-primary/40 transition-colors"
 >
 <div className="flex items-center gap-3 mb-md">
 <span aria-hidden="true" className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>workspace_premium</span>
 <h3 className="font-headline-md text-headline-md text-on-surface font-bold">Giao kèo thưởng</h3>
 </div>
 <div className="text-center mb-md">
 <p className="font-headline-lg text-headline-lg text-primary font-bold mb-1">Đi xem phim</p>
 </div>
 <div className="flex justify-between items-center px-4 py-2 bg-inverse-on-surface rounded-full">
 <div className="flex items-center gap-1">
 <span aria-hidden="true" className="material-symbols-outlined text-primary-container text-sm" style={{ fontVariationSettings:"'FILL' 1" }}>diamond</span>
 <span className="font-label-md text-label-md text-on-surface font-bold">30</span>
 </div>
 <span className="font-label-md text-label-md text-on-surface-variant">/</span>
 <div className="flex items-center gap-1">
 <span aria-hidden="true" className="material-symbols-outlined text-outline text-sm">diamond</span>
 <span className="font-label-md text-label-md text-outline">50</span>
 </div>
 </div>
 </section>
 </div>

 {/* Recent Sessions */}
 <section className=" mt-4">
 <h3 className="font-headline-md text-headline-md text-on-surface mb-lg font-bold">Lịch sử học tập gần đây</h3>
 <div className="space-y-4">
 <div 
 onClick={() => navigate('/session-detail')}
 className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg border border-surface-variant/30 hover:shadow-sm transition-shadow cursor-pointer"
 >
 <div className="flex items-center gap-4">
 <div className="w-10 h-10 rounded-full bg-primary-fixed/20 flex items-center justify-center">
 <span aria-hidden="true" className="material-symbols-outlined text-primary">functions</span>
 </div>
 <div>
 <p className="font-body-md text-body-md text-on-surface font-medium">Toán: Phân số</p>
 <p className="font-label-md text-label-md text-on-surface-variant">Hôm nay, 18:30</p>
 </div>
 </div>
 <span className="font-label-md text-label-md text-on-surface-variant">25 phút</span>
 </div>

 <div 
 onClick={() => navigate('/session-detail')}
 className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg border border-surface-variant/30 hover:shadow-sm transition-shadow cursor-pointer"
 >
 <div className="flex items-center gap-4">
 <div className="w-10 h-10 rounded-full bg-secondary-fixed/20 flex items-center justify-center">
 <span aria-hidden="true" className="material-symbols-outlined text-secondary">spellcheck</span>
 </div>
 <div>
 <p className="font-body-md text-body-md text-on-surface font-medium">Tiếng Anh: Từ vựng Unit 4</p>
 <p className="font-label-md text-label-md text-on-surface-variant">Hôm qua, 19:00</p>
 </div>
 </div>
 <span className="font-label-md text-label-md text-on-surface-variant">35 phút</span>
 </div>
 </div>
 </section>
 </div>
 </main>
 </div>
 );
}
