import React from 'react';
import { useNavigate } from 'react-router';

export default function LearningRiverScreen() {
 const navigate = useNavigate();

 return (
 <div className="bg-surface text-on-surface min-h-full flex flex-col font-body-md antialiased overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container pb-28 pt-16">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm h-16 flex items-center justify-between px-4 max-w-7xl mx-auto left-0 right-0">
 <div
 onClick={() => navigate('/home')}
 className="flex items-center gap-2 cursor-pointer"
 >
 <span
 className="material-symbols-outlined text-primary text-2xl"
 style={{ fontVariationSettings:"'FILL' 1" }}
 >
 waves
 </span>
 <span className="font-bold text-2xl tracking-tighter text-primary">RIVER</span>
 </div>
 <div className="w-8"></div>
 </header>

 {/* Main Canvas */}
 <main className="flex-grow px-4 relative flex flex-col items-center max-w-3xl mx-auto w-full mt-4">
 {/* Background decorative soft ambient blobs */}
 <div className="absolute top-10 -left-20 w-64 h-64 bg-primary-fixed-dim/20 rounded-full blur-3xl pointer-events-none"></div>
 <div className="absolute top-1/2 -right-20 w-80 h-80 bg-secondary-container/30 rounded-full blur-3xl pointer-events-none"></div>

 <div className="w-full relative z-10 flex flex-col items-center mb-8 text-center">
 <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold mb-3 shadow-xs">
 Hành trình hiện tại
 </span>
 <h1 className="text-2xl font-bold text-on-surface mb-2">
 Dòng sông học tập
 </h1>
 <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">
 Theo dõi tiến trình kiến thức của bạn. Mỗi chặng đường là một cột mốc mới trên dòng chảy tư duy.
 </p>
 </div>

 {/* The River Map Container */}
 <div className="relative w-full max-w-md mx-auto py-8 flex flex-col items-center min-h-[480px]">
 {/* SVG Background River Path */}
 <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="none" viewBox="0 0 100 400">
 {/* Inactive background path */}
 <path
 d="M 50 20 C 80 80, 20 150, 50 210 C 80 270, 20 340, 50 380"
 fill="none"
 stroke="#e4e0ef"
 strokeWidth="4"
 strokeLinecap="round"
 />
 {/* Active flowing path up to current node */}
 <path
 d="M 50 20 C 80 80, 20 150, 50 210"
 fill="none"
 stroke="#9890e8"
 strokeWidth="4"
 strokeLinecap="round"
 strokeDasharray="10, 15"
 className="animate-[flow_20s_linear_infinite]"
 />
 </svg>

 {/* Node 1: Completed */}
 <div
 onClick={() => navigate('/lesson/math-fractions')}
 className="absolute top-[5%] right-[12%] flex items-center gap-3.5 group cursor-pointer hover:-translate-y-1 transition-transform"
 >
 <div className="text-right">
 <h3 className="font-bold text-sm text-on-surface">Phân số</h3>
 <p className="text-xs text-on-surface-variant font-medium">Hoàn thành</p>
 </div>
 <div className="w-12 h-12 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center shadow-md relative z-10 border-4 border-surface group-hover:border-primary-fixed-dim transition-colors">
 <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 check
 </span>
 </div>
 </div>

 {/* Node 2: Completed */}
 <div
 onClick={() => navigate('/lesson/math-percentages')}
 className="absolute top-[32%] left-[12%] flex flex-row-reverse items-center gap-3.5 group cursor-pointer hover:-translate-y-1 transition-transform"
 >
 <div className="text-left">
 <h3 className="font-bold text-sm text-on-surface">Phần trăm</h3>
 <p className="text-xs text-on-surface-variant font-medium">Hoàn thành</p>
 </div>
 <div className="w-12 h-12 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center shadow-md relative z-10 border-4 border-surface group-hover:border-primary-fixed-dim transition-colors">
 <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 check
 </span>
 </div>
 </div>

 {/* Node 3: Current Active */}
 <div
 onClick={() => navigate('/lesson/math-ratios')}
 className="absolute top-[58%] right-[10%] flex items-center gap-3.5 group cursor-pointer"
 >
 <div className="text-right">
 <h3 className="font-bold text-lg text-primary">Tỷ lệ</h3>
 <p className="text-xs font-bold text-primary-container">Đang học</p>
 </div>
 {/* Active glowing node */}
 <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center relative z-10 border-4 border-surface shadow-[0_0_24px_rgba(91,83,167,0.45)] group-hover:scale-105 transition-transform">
 <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 school
 </span>
 {/* Progress indicator ring */}
 <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 64 64">
 <circle cx="32" cy="32" fill="none" r="28" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.5"></circle>
 <circle
 cx="32"
 cy="32"
 fill="none"
 r="28"
 stroke="#ffffff"
 strokeDasharray="175.9"
 strokeDashoffset="70"
 strokeLinecap="round"
 strokeWidth="2.5"
 ></circle>
 </svg>
 </div>
 </div>

 {/* Node 4: Future */}
 <div className="absolute top-[86%] left-[12%] flex flex-row-reverse items-center gap-3.5 opacity-60 group cursor-not-allowed">
 <div className="text-left">
 <h3 className="font-bold text-sm text-on-surface">Đại số</h3>
 <p className="text-xs text-outline font-medium">Chưa mở khóa</p>
 </div>
 <div className="w-11 h-11 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center relative z-10 border-4 border-surface">
 <span className="material-symbols-outlined text-base" style={{ fontVariationSettings:"'FILL' 1" }}>
 lock
 </span>
 </div>
 </div>
 </div>

 {/* Summary Card below the river */}
 <div className="w-full max-w-md mx-auto mt-4 bg-surface-bright rounded-2xl p-5 shadow-[0_4px_24px_rgba(152,144,232,0.08)] border border-surface-variant/50 flex flex-col gap-3">
 <h4 className="font-bold text-sm text-on-surface">Tóm tắt tiến độ</h4>
 <div className="flex justify-between items-center text-xs">
 <span className="text-on-surface-variant font-medium">Bài học hoàn thành</span>
 <span className="font-stat-number text-lg font-bold text-primary">12/24</span>
 </div>
 <div className="w-full h-2.5 bg-surface-variant rounded-full overflow-hidden">
 <div className="h-full bg-primary-container w-1/2 rounded-full relative">
 <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-on-primary rounded-full mr-0.5 shadow-xs"></div>
 </div>
 </div>
 </div>
 </main>
 </div>
 );
}
