import React from 'react';
import { useNavigate } from 'react-router';

export default function RewardDetailScreen() {
 const navigate = useNavigate();

 return (
 <div className="bg-surface text-on-surface font-body-md min-h-full flex items-center justify-center p-4 antialiased selection:bg-primary-container selection:text-on-primary-container">
 {/* Modal Container */}
 <main className="w-full max-w-md bg-surface-container-lowest rounded-[28px] shadow-[0_12px_40px_rgba(152,144,232,0.15)] overflow-hidden flex flex-col relative border border-surface-variant/60 animate-in fade-in zoom-in-95 duration-200">
 {/* Header Image / Banner */}
 <div className="h-52 w-full relative bg-surface-container">
 <img
 className="w-full h-full object-cover"
 alt="Movie & Popcorn Reward"
 src="https://lh3.googleusercontent.com/aida-public/AB6AXuCH4kY4c-lWzoIsi9uKjav-qV0YpuXqABgaDd7tE5JQbT1FoiT1ABoagLRkaFcDPyJqIxgp56pHaMHaw6-qmoN4dMrocN9whkfCke_ZEJkqnlsyu6V7mRvA1_y76CPFhYzEgOyqoQMJW3i1zgjeuoeH2YmE2estvqRGdyI6_pGgFDd3BedpekHJezvYLi2B-IRUx9aFSkqCxTTMKfU6KSYKERveTc8LPGqtfSJGvIpzVmIWJ3lWQblkZg"
 />
 {/* Close Button Overlay */}
 <button
 onClick={() => navigate(-1)}
 aria-label="Đóng"
 className="absolute top-4 right-4 w-10 h-10 bg-surface/70 backdrop-blur-md rounded-full flex items-center justify-center text-on-surface hover:bg-surface-variant transition-colors active:scale-95 shadow-xs"
 >
 <span className="material-symbols-outlined text-xl">close</span>
 </button>
 </div>

 {/* Content Area */}
 <div className="p-6 flex flex-col gap-6 relative -mt-6 bg-surface-container-lowest rounded-t-[28px]">
 {/* Title & Status */}
 <div className="flex flex-col gap-1.5 text-center items-center">
 <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-secondary-container/50 text-secondary-fixed-dim rounded-full text-xs font-semibold tracking-wide">
 <span className="material-symbols-outlined text-sm">hourglass_empty</span>
 Đang chờ phụ huynh
 </span>
 <h1 className="text-2xl font-bold text-primary mt-1">
 Xem một bộ phim
 </h1>
 <p className="text-sm text-on-surface-variant font-medium">
 Phần thưởng cuối tuần dành cho bạn.
 </p>
 </div>

 {/* Progress Section */}
 <div className="bg-surface-container p-4 rounded-2xl flex flex-col gap-2.5">
 <div className="flex justify-between items-center mb-0.5">
 <span className="text-xs font-semibold text-on-surface-variant">Tiến độ</span>
 <div className="flex items-center gap-1 text-xs font-bold text-primary">
 <span className="material-symbols-outlined text-primary text-base" style={{ fontVariationSettings:"'FILL' 1" }}>
 diamond
 </span>
 <span>30 / 50</span>
 </div>
 </div>
 {/* Progress Bar */}
 <div className="w-full h-3 bg-surface-variant rounded-full overflow-hidden relative">
 <div className="h-full bg-primary rounded-full transition-all duration-1000 ease-out w-[60%]"></div>
 </div>
 <p className="text-xs text-tertiary text-center font-medium mt-0.5">
 Còn thiếu <strong className="text-primary font-bold">20</strong> kim cương
 </p>
 </div>

 {/* Detail List */}
 <div className="flex flex-col gap-4">
 <div className="flex items-start gap-3.5">
 <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary shrink-0">
 <span className="material-symbols-outlined text-xl">description</span>
 </div>
 <div>
 <h3 className="font-bold text-sm text-on-surface">Điều kiện</h3>
 <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
 Cần tích lũy đủ 50 kim cương từ việc hoàn thành bài tập.
 </p>
 </div>
 </div>

 <div className="flex items-start gap-3.5">
 <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary shrink-0">
 <span className="material-symbols-outlined text-xl">schedule</span>
 </div>
 <div>
 <h3 className="font-bold text-sm text-on-surface">Thời hạn</h3>
 <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
 Không có thời hạn. Hãy cố gắng lên nhé!
 </p>
 </div>
 </div>
 </div>

 {/* Actions */}
 <div className="mt-1 flex gap-3 pt-4 border-t border-surface-variant">
 <button
 onClick={() => navigate(-1)}
 className="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-primary bg-inverse-on-surface hover:bg-surface-variant transition-colors flex items-center justify-center active:scale-98"
 >
 Đóng
 </button>
 <button
 onClick={() => navigate('/parent-contract')}
 className="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-on-primary bg-primary hover:opacity-90 transition-opacity shadow-sm flex items-center justify-center active:scale-98"
 >
 Xem chi tiết
 </button>
 </div>
 </div>
 </main>
 </div>
 );
}
