import React from 'react';
import { useNavigate } from 'react-router';

export default function RewardsHubScreen() {
 const navigate = useNavigate();

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col font-body-md antialiased pt-16 pb-28 selection:bg-primary-container selection:text-on-primary-container">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm flex items-center justify-between px-4 h-16 left-0 right-0 max-w-7xl mx-auto">
 <button
 onClick={() => navigate(-1)}
 aria-label="Quay lại"
 className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant transition-colors group active:scale-95"
 >
 <span className="material-symbols-outlined text-primary">arrow_back</span>
 </button>
 <h1 className="font-headline-md text-xl text-primary font-bold tracking-tight">
 Phần thưởng
 </h1>
 <div className="w-10 h-10"></div>
 </header>

 {/* Main Content */}
 <main className="flex-grow flex flex-col max-w-3xl mx-auto w-full px-4 mt-4 space-y-6">
 {/* Diamond Balance Card */}
 <section className="bg-gradient-to-br from-surface-container-low to-surface-container rounded-3xl p-6 shadow-[0_4px_24px_rgba(152,144,232,0.08)] flex flex-col items-center justify-center space-y-3 border border-surface-variant/40">
 <div className="w-16 h-16 rounded-full bg-primary-container/20 flex items-center justify-center">
 <span
 className="material-symbols-outlined text-3xl text-primary"
 style={{ fontVariationSettings:"'FILL' 1" }}
 >
 diamond
 </span>
 </div>
 <div className="text-center">
 <h2 className="font-stat-number text-4xl font-bold text-on-surface">24</h2>
 <p className="text-sm font-medium text-on-surface-variant mt-1">Kim cương hiện có</p>
 </div>
 </section>

 {/* Active Goal */}
 <section className="space-y-3">
 <div className="flex items-center justify-between px-1">
 <h3 className="font-bold text-base text-on-surface">
 Thỏa thuận với phụ huynh
 </h3>
 <button
 onClick={() => navigate('/parent-contract')}
 className="text-xs font-bold text-primary hover:underline"
 >
 Chi tiết
 </button>
 </div>
 <div
 onClick={() => navigate('/reward-detail')}
 className="bg-surface-bright rounded-3xl p-6 shadow-[0_4px_24px_rgba(152,144,232,0.08)] border border-outline-variant/30 relative overflow-hidden group cursor-pointer hover:border-primary/40 transition-all active:scale-[0.99]"
 >
 {/* Decorative background blob */}
 <div className="absolute -right-8 -top-8 w-32 h-32 bg-secondary-container/30 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700"></div>
 <div className="relative z-10">
 <div className="flex justify-between items-start mb-4">
 <div>
 <h4 className="font-bold text-lg text-on-surface">Xem một bộ phim</h4>
 <p className="text-xs text-on-surface-variant mt-0.5">
 Mục tiêu đang thực hiện
 </p>
 </div>
 <div className="flex items-center space-x-1 bg-surface-container px-3 py-1.5 rounded-full shadow-xs">
 <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings:"'FILL' 1" }}>
 diamond
 </span>
 <span className="text-xs font-bold text-primary">50</span>
 </div>
 </div>

 {/* Progress Bar */}
 <div className="space-y-2">
 <div className="flex justify-between text-xs font-semibold">
 <span className="text-on-surface-variant">Tiến độ</span>
 <span className="text-primary font-bold">30 / 50</span>
 </div>
 <div className="h-3 w-full bg-tertiary-fixed rounded-full overflow-hidden relative">
 <div
 className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-1000 ease-out"
 style={{ width: '60%' }}
 ></div>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Available Rewards */}
 <section className="space-y-3 pb-6">
 <div className="flex items-center justify-between px-1">
 <h3 className="font-bold text-base text-on-surface">
 Phần thưởng của mình
 </h3>
 <button
 onClick={() => navigate('/self-reward')}
 className="text-xs font-bold text-primary hover:underline"
 >
 Xem mục tiêu
 </button>
 </div>

 <div className="grid grid-cols-1 gap-3.5">
 {/* Reward Item 1 */}
 <div
 onClick={() => navigate('/self-reward')}
 className="bg-surface-bright rounded-2xl p-5 flex items-center justify-between shadow-[0_4px_24px_rgba(152,144,232,0.06)] border border-outline-variant/20 hover:border-primary/30 transition-all cursor-pointer group active:scale-98"
 >
 <div className="flex items-center space-x-3.5">
 <div className="w-12 h-12 rounded-2xl bg-secondary-container/40 flex items-center justify-center text-on-secondary-container group-hover:scale-105 transition-transform">
 <span className="material-symbols-outlined text-xl">gamepad</span>
 </div>
 <div>
 <h4 className="font-bold text-sm text-on-surface">
 Chơi game 30 phút
 </h4>
 <p className="text-xs text-on-surface-variant">Thư giãn cuối tuần</p>
 </div>
 </div>
 <div className="flex items-center space-x-1 bg-surface-container px-2.5 py-1 rounded-full">
 <span className="text-xs font-bold text-on-surface">20</span>
 <span className="material-symbols-outlined text-primary text-xs" style={{ fontVariationSettings:"'FILL' 1" }}>
 diamond
 </span>
 </div>
 </div>

 {/* Reward Item 2 */}
 <div
 onClick={() => navigate('/self-reward')}
 className="bg-surface-bright rounded-2xl p-5 flex items-center justify-between shadow-[0_4px_24px_rgba(152,144,232,0.06)] border border-outline-variant/20 hover:border-primary/30 transition-all cursor-pointer group active:scale-98"
 >
 <div className="flex items-center space-x-3.5">
 <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed/60 flex items-center justify-center text-tertiary group-hover:scale-105 transition-transform">
 <span className="material-symbols-outlined text-xl">menu_book</span>
 </div>
 <div>
 <h4 className="font-bold text-sm text-on-surface">
 Mua truyện tranh mới
 </h4>
 <p className="text-xs text-on-surface-variant">1 cuốn tự chọn</p>
 </div>
 </div>
 <div className="flex items-center space-x-1 bg-surface-container px-2.5 py-1 rounded-full">
 <span className="text-xs font-bold text-on-surface">100</span>
 <span className="material-symbols-outlined text-primary text-xs" style={{ fontVariationSettings:"'FILL' 1" }}>
 diamond
 </span>
 </div>
 </div>
 </div>
 </section>
 </main>
 </div>
 );
}
