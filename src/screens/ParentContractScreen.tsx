import React, { useState } from 'react';
import { useNavigate } from 'react-router';

export default function ParentContractScreen() {
 const navigate = useNavigate();
 const [currentProgress, setCurrentProgress] = useState(45);
 const targetDiamonds = 80;
 const [isEditing, setIsEditing] = useState(false);
 const [rewardName, setRewardName] = useState('Đi xem phim cuối tuần');
 const [conditionName, setConditionName] = useState('80 kim cương học tập');
 const [isCompleted, setIsCompleted] = useState(false);

 const handleConfirmCompletion = () => {
 setIsCompleted(true);
 setTimeout(() => {
 navigate('/reward-detail');
 }, 600);
 };

 const progressPercent = Math.min(100, Math.round((currentProgress / targetDiamonds) * 100));

 return (
 <div className="bg-surface text-on-surface font-body-md antialiased min-h-full flex flex-col pt-16 selection:bg-primary-container selection:text-on-primary-container pb-24">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm flex items-center justify-between px-4 h-16 transition-all duration-300 left-0 right-0 max-w-7xl mx-auto">
 <div className="flex items-center gap-4">
 <button
 onClick={() => navigate(-1)}
 aria-label="Quay lại"
 className="text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center p-2 rounded-full hover:bg-surface-variant/40 active:scale-95"
 >
 <span className="material-symbols-outlined">arrow_back</span>
 </button>
 <h1 className="font-headline-md text-xl text-primary font-bold tracking-tight">
 Giao ước với phụ huynh
 </h1>
 </div>
 </header>

 {/* Main Content */}
 <main className="flex-grow w-full max-w-3xl mx-auto px-4 py-6 space-y-6">
 {/* Welcome Hero Card */}
 <section className="bg-surface-container rounded-3xl p-6 relative overflow-hidden shadow-[0_8px_24px_rgba(152,144,232,0.06)] border border-surface-variant/50 flex flex-col items-center gap-6">
 <div className="flex-1 z-10 space-y-2 text-left">
 <h2 className="font-bold text-xl text-on-surface">Đạt mục tiêu để nhận thưởng!</h2>
 <p className="text-on-surface-variant text-sm leading-relaxed">
 Thảo luận cùng phụ huynh để thiết lập một phần thưởng hấp dẫn khi bạn hoàn thành mục tiêu học tập.
 </p>
 </div>
 <div className="w-24 h-24 shrink-0 z-10 flex items-center justify-center bg-primary-container/20 rounded-full text-primary">
 <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 handshake
 </span>
 </div>
 {/* Decorative blur */}
 <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
 </section>

 {/* Current Contract Bento Card */}
 <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-[0_4px_16px_rgba(91,83,167,0.04)] border border-outline-variant/30 space-y-6">
 <div className="flex items-center justify-between border-b border-surface-variant/50 pb-3">
 <h3 className="font-bold text-lg text-primary flex items-center gap-2">
 <span className="material-symbols-outlined text-primary">contract</span>
 Giao ước hiện tại
 </h3>
 <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-secondary-container/50 text-on-secondary-container rounded-full text-xs font-semibold">
 <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
 Đang tiến tới
 </span>
 </div>

 <div className="grid grid-cols-1 gap-4">
 {/* Reward Detail */}
 <div className="space-y-1.5">
 <label className="text-xs font-bold text-on-surface-variant block uppercase tracking-wider">
 Phần thưởng (Reward Name)
 </label>
 {isEditing ? (
 <input
 type="text"
 value={rewardName}
 onChange={(e) => setRewardName(e.target.value)}
 className="w-full p-3 bg-surface rounded-xl border border-primary text-on-surface font-medium text-sm outline-none focus:ring-2 focus:ring-primary/20"
 />
 ) : (
 <div className="p-3.5 bg-surface rounded-2xl border border-surface-dim font-medium text-on-surface flex items-center gap-2.5 shadow-xs">
 <span className="material-symbols-outlined text-tertiary">movie</span>
 <span>{rewardName}</span>
 </div>
 )}
 </div>

 {/* Condition Detail */}
 <div className="space-y-1.5">
 <label className="text-xs font-bold text-on-surface-variant block uppercase tracking-wider">
 Điều kiện (Condition)
 </label>
 {isEditing ? (
 <input
 type="text"
 value={conditionName}
 onChange={(e) => setConditionName(e.target.value)}
 className="w-full p-3 bg-surface rounded-xl border border-primary text-on-surface font-medium text-sm outline-none focus:ring-2 focus:ring-primary/20"
 />
 ) : (
 <div className="p-3.5 bg-surface rounded-2xl border border-surface-dim font-medium text-on-surface flex items-center gap-2.5 shadow-xs">
 <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings:"'FILL' 1" }}>
 diamond
 </span>
 <span>{conditionName}</span>
 </div>
 )}
 </div>
 </div>

 {/* Progress Visualizer */}
 <div className="pt-2 space-y-2">
 <div className="flex justify-between items-end">
 <span className="text-xs font-semibold text-on-surface-variant">Tiến độ hiện tại</span>
 <span className="font-stat-number text-3xl text-primary font-bold tracking-tight">
 {currentProgress}/{targetDiamonds}
 </span>
 </div>
 <div className="w-full h-3.5 bg-tertiary-fixed rounded-full overflow-hidden relative">
 <div
 className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-1000 ease-out"
 style={{ width: `${progressPercent}%` }}
 ></div>
 </div>
 <p className="text-xs text-tertiary text-right font-medium">
 Cố lên! Bạn sắp đạt được rồi.
 </p>
 </div>

 {/* Action Buttons */}
 <div className="flex flex-col gap-3 pt-4 border-t border-surface-variant/30">
 <button
 onClick={() => setIsEditing(!isEditing)}
 className="flex-1 py-3.5 px-6 bg-secondary-fixed text-on-secondary-fixed font-bold text-sm rounded-2xl hover:bg-secondary-fixed-dim transition-colors flex items-center justify-center gap-2 active:scale-98"
 >
 <span className="material-symbols-outlined text-[20px]">
 {isEditing ? 'done' : 'edit'}
 </span>
 {isEditing ? 'Lưu thay đổi' : 'Chỉnh sửa'}
 </button>
 <button
 onClick={handleConfirmCompletion}
 className="flex-1 py-3.5 px-6 bg-primary text-on-primary font-bold text-sm rounded-2xl hover:bg-primary/90 transition-colors shadow-sm flex items-center justify-center gap-2 active:scale-98"
 >
 <span className="material-symbols-outlined text-[20px]">check_circle</span>
 {isCompleted ? 'Đang chuyển tiếp...' : 'Xác nhận hoàn thành'}
 </button>
 </div>
 </section>
 </main>
 </div>
 );
}
