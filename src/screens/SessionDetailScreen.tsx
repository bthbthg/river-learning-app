import React from 'react';
import { useNavigate } from 'react-router';

export default function SessionDetailScreen() {
 const navigate = useNavigate();

 return (
 <div className="bg-surface text-on-surface font-body-md min-h-full antialiased flex flex-col items-center justify-between p-4 selection:bg-primary-container selection:text-on-primary-container">
 <main className="w-full max-w-2xl px-2 py-6 flex-1 flex flex-col gap-6">
 {/* Header */}
 <header className="flex flex-col items-center justify-center text-center pt-2">
 <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-container text-on-primary-container mb-3 shadow-sm">
 <span className="material-symbols-outlined text-3xl">calculate</span>
 </div>
 <h1 className="text-2xl font-bold text-primary tracking-tight">
 Phiên học
 </h1>
 <p className="text-sm text-on-surface-variant mt-1 font-medium">
 Chi tiết hoạt động
 </p>
 </header>

 {/* Bento Grid Layout for Details */}
 <section className="flex flex-col gap-4 w-full">
 {/* Hero Stat Card */}
 <div className="bg-surface-container-low rounded-3xl p-6 flex flex-col items-start justify-between gap-4 shadow-[0_4px_24px_rgba(152,144,232,0.06)] border border-surface-dim/30">
 <div className="flex flex-col gap-0.5">
 <span className="text-xs font-bold text-primary uppercase tracking-wider">
 Môn học
 </span>
 <span className="text-2xl font-bold text-on-surface">Toán</span>
 </div>
 <div className="flex flex-wrap gap-2">
 <span className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold">
 <span className="material-symbols-outlined text-[16px]">timer</span>
 18 phút
 </span>
 <span className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold">
 <span className="material-symbols-outlined text-[16px]">extension</span>
 Thử thách thực tế
 </span>
 <span className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-inverse-on-surface text-primary text-xs font-bold border border-primary-fixed">
 <span className="material-symbols-outlined text-[16px]">check_circle</span>
 Hoàn thành
 </span>
 </div>
 </div>

 {/* Objectives Card */}
 <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-[0_4px_24px_rgba(152,144,232,0.04)] border border-surface-dim/20 flex flex-col gap-3">
 <div className="flex items-center gap-2 text-primary font-bold text-base">
 <span className="material-symbols-outlined text-xl">track_changes</span>
 <h2>Mục tiêu</h2>
 </div>
 <p className="text-sm text-on-surface-variant leading-relaxed">
 Áp dụng phần trăm vào tình huống thực tế.
 </p>
 <div className="w-full h-1.5 bg-surface-variant rounded-full mt-2 overflow-hidden">
 <div className="h-full bg-primary w-full rounded-full"></div>
 </div>
 </div>

 {/* Results & Feedback Cards */}
 <div className="grid grid-cols-1 gap-4">
 {/* Result Card */}
 <div className="bg-surface-container-lowest rounded-3xl p-5 shadow-[0_4px_24px_rgba(152,144,232,0.04)] border border-surface-dim/20 flex items-center justify-between">
 <div className="flex flex-col gap-0.5">
 <div className="flex items-center gap-1.5 text-primary font-bold text-sm">
 <span className="material-symbols-outlined text-lg">analytics</span>
 <h2>Kết quả</h2>
 </div>
 <p className="text-xs text-on-surface-variant">Số câu trả lời đúng</p>
 </div>
 <div className="flex items-baseline gap-1">
 <span className="font-stat-number text-3xl font-bold text-primary">7</span>
 <span className="text-sm font-semibold text-on-surface-variant">/ 8</span>
 </div>
 </div>

 {/* Feedback Card */}
 <div className="bg-surface-container-lowest rounded-3xl p-5 shadow-[0_4px_24px_rgba(152,144,232,0.04)] border border-surface-dim/20 flex items-center justify-between">
 <div className="flex items-center gap-1.5 text-primary font-bold text-sm">
 <span className="material-symbols-outlined text-lg">forum</span>
 <h2>Phản hồi</h2>
 </div>
 <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface text-xs font-bold">
 <span className="material-symbols-outlined text-sm text-primary">thumb_up</span>
 Dễ hiểu
 </span>
 </div>
 </div>
 </section>

 {/* Actions */}
 <section className="w-full mt-auto pt-4 flex flex-col gap-3">
 <button
 onClick={() => navigate('/lesson/math-percentages')}
 className="w-full bg-primary text-on-primary font-bold text-sm py-4 rounded-2xl shadow-md hover:bg-on-primary-fixed-variant transition-all flex items-center justify-center gap-2 active:scale-98"
 >
 <span className="material-symbols-outlined text-lg">replay</span>
 Xem lại bài
 </button>
 <button
 onClick={() => navigate(-1)}
 className="w-full bg-inverse-on-surface text-primary font-bold text-sm py-4 rounded-2xl hover:bg-surface-container-high transition-all flex items-center justify-center gap-2 active:scale-98"
 >
 <span className="material-symbols-outlined text-lg">close</span>
 Đóng
 </button>
 </section>
 </main>
 </div>
 );
}
