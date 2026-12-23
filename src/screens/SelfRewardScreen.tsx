import React, { useState } from 'react';
import { useNavigate } from 'react-router';

export default function SelfRewardScreen() {
 const navigate = useNavigate();
 const [isEditing, setIsEditing] = useState(false);
 const [goalTitle, setGoalTitle] = useState('30 phút chơi game');
 const [focusTarget, setFocusTarget] = useState(20);
 const [currentProgress, setCurrentProgress] = useState(15);
 const [isConfirmed, setIsConfirmed] = useState(false);

 const progressPercent = Math.min(100, Math.round((currentProgress / focusTarget) * 100));

 const handleConfirm = () => {
 setIsConfirmed(true);
 setTimeout(() => {
 navigate('/rewards');
 }, 600);
 };

 return (
 <div className="bg-surface text-on-surface min-h-full flex flex-col antialiased selection:bg-primary-container selection:text-on-primary-container pb-28">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm h-16 flex items-center justify-between px-4 max-w-7xl mx-auto left-0 right-0">
 <button
 onClick={() => navigate(-1)}
 aria-label="Quay lại"
 className="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 duration-200 p-2 rounded-full hover:bg-surface-variant/40"
 >
 <span className="material-symbols-outlined">arrow_back</span>
 </button>
 <h1 className="font-headline-md text-xl text-primary font-bold tracking-tight">
 Phần thưởng của mình
 </h1>
 <div className="w-8"></div>
 </header>

 <main className="flex-grow pt-[80px] px-4 max-w-2xl mx-auto w-full">
 <div className="flex flex-col gap-6 mt-4">
 {/* Hero Image / Visual Anchor */}
 <div className="w-full aspect-[16/10] rounded-3xl overflow-hidden shadow-sm border border-outline-variant/30 bg-surface-container-low relative">
 <img
 className="w-full h-full object-cover"
 alt="Self Reward Illustration"
 src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNA_Fm2jT33dug0qI67XQ_ZK0GSvjjv4RsAf07PK1zct7cyLw7xjrG-R2QP3emHhcO1asQnBwdPBFi3LoWOLYGo6IBToYXwWvPGGbIr927bJVsB9VfxqeXoIaDzN8qp3LCRRHyLIs6Ng2cFg9Cdb0GIHHp_4LBJkaJ4sbG5zcX6c8HHuNEaImwnWvejo_LZYT_15pa5G43MtI2vR8WmMym_CLdiWKHqLms93PM7eX0yKNzakcRdO5q1g"
 />
 </div>

 {/* Current Goal Card */}
 <div className="bg-surface-container-lowest rounded-3xl shadow-[0_4px_24px_rgba(152,144,232,0.06)] p-6 border border-primary-fixed-dim/20">
 <div className="flex justify-between items-start mb-4">
 <div>
 <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">
 Mục tiêu hiện tại
 </p>
 {isEditing ? (
 <input
 type="text"
 value={goalTitle}
 onChange={(e) => setGoalTitle(e.target.value)}
 className="w-full p-2.5 bg-surface border border-primary rounded-xl font-bold text-lg text-on-surface outline-none"
 />
 ) : (
 <h2 className="text-xl font-bold text-on-surface">
 {goalTitle}
 </h2>
 )}
 </div>
 <span className="material-symbols-outlined text-primary-container text-4xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 sports_esports
 </span>
 </div>

 <p className="text-sm text-on-surface-variant mb-6">
 Sau khi hoàn thành <span className="font-bold text-primary">{focusTarget} phút học</span> tập trung.
 </p>

 {/* Progress Section */}
 <div className="space-y-2 mb-5">
 <div className="flex justify-between text-xs font-semibold">
 <span className="text-on-surface-variant">Tiến độ</span>
 <span className="text-primary font-bold">{currentProgress} / {focusTarget} phút</span>
 </div>
 <div className="w-full bg-surface-container-high rounded-full h-3 overflow-hidden relative">
 <div
 className="bg-primary h-full rounded-full transition-all duration-500 relative"
 style={{ width: `${progressPercent}%` }}
 >
 {/* Playful droplet at the tip */}
 <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary-container rounded-full shadow-[0_0_8px_rgba(152,144,232,0.6)]"></div>
 </div>
 </div>
 </div>

 <div className="flex items-center gap-2 text-on-surface-variant bg-inverse-on-surface p-3.5 rounded-2xl">
 <span className="material-symbols-outlined text-secondary text-lg">info</span>
 <p className="text-xs font-medium">Cố lên! Bạn sắp đạt được phần thưởng rồi.</p>
 </div>
 </div>

 {/* Actions */}
 <div className="flex flex-col gap-3 mt-1">
 <button
 onClick={() => setIsEditing(!isEditing)}
 className="flex-1 py-4 px-6 rounded-2xl bg-inverse-on-surface text-primary font-bold text-sm hover:bg-surface-container-high transition-colors flex justify-center items-center gap-2 shadow-xs active:scale-98"
 >
 <span className="material-symbols-outlined text-lg">
 {isEditing ? 'done' : 'edit'}
 </span>
 {isEditing ? 'Hoàn tất sửa' : 'Chỉnh sửa'}
 </button>
 <button
 onClick={handleConfirm}
 className="flex-1 py-4 px-6 rounded-2xl bg-primary text-on-primary font-bold text-sm hover:opacity-90 transition-opacity flex justify-center items-center gap-2 shadow-[0_8px_16px_rgba(91,83,167,0.15)] active:scale-98"
 >
 <span className="material-symbols-outlined text-lg">check_circle</span>
 {isConfirmed ? 'Đã xác nhận' : 'Xác nhận'}
 </button>
 </div>
 </div>
 </main>
 </div>
 );
}
