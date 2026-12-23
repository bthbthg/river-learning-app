import React, { useState } from 'react';
import { useNavigate } from 'react-router';

export default function ParentConnectedScreen() {
 const navigate = useNavigate();
 const [showManageModal, setShowManageModal] = useState(false);
 const [guardianName] = useState('Nguyễn Văn A');

 return (
 <div className="bg-background text-on-background font-body-md min-h-full pt-16 pb-24 antialiased font-sans selection:bg-primary-container selection:text-on-primary-container">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm">
 <div className="flex justify-between items-center px-container-margin h-16 w-full max-w-[1280px] mx-auto">
 <button 
 onClick={() => navigate('/profile')}
 className="text-on-surface-variant hover:bg-primary-container/20 transition-colors active:scale-95 duration-200 rounded-full p-2 flex items-center justify-center cursor-pointer"
 >
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 </button>
 <h1 
 onClick={() => navigate('/home')}
 className="font-headline-md text-headline-md font-bold text-primary tracking-tight cursor-pointer"
 >
 RIVER
 </h1>
 <div className="w-10"></div>
 </div>
 </header>

 {/* Main Content Canvas */}
 <main className="max-w-[800px] mx-auto px-container-margin pt-xl">
 {/* Header Section */}
 <div className="flex flex-col items-center justify-center text-center mb-xl">
 <div className="relative mb-6">
 <div className="w-24 h-24 rounded-full bg-secondary-container flex items-center justify-center relative z-10 shadow-sm">
 <span className="material-symbols-outlined text-4xl text-primary">family_restroom</span>
 </div>
 <div className="absolute -top-2 -right-2 text-primary animate-pulse z-20">
 <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>kid_star</span>
 </div>
 </div>
 <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-2 font-bold">
 Đã kết nối với phụ huynh
 </h2>
 <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[500px]">
 Tài khoản của bạn hiện đã được liên kết với người giám hộ.
 </p>
 </div>

 {/* Connection Info Card */}
 <div className="bg-surface-container-lowest rounded-2xl shadow-[0_4px_24px_rgba(152,144,232,0.06)] p-lg mb-xl relative overflow-hidden group hover:shadow-[0_8px_32px_rgba(152,144,232,0.1)] transition-all duration-300 border border-surface-variant/30">
 {/* Decorative gradient */}
 <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
 <div className="flex items-center space-x-4 relative z-10">
 <div className="w-14 h-14 rounded-full overflow-hidden bg-surface-container-high flex-shrink-0 border-2 border-primary/20">
 <img 
 className="w-full h-full object-cover" 
 alt="Người giám hộ" 
 src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80"
 />
 </div>
 <div>
 <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-1 font-semibold text-xs text-primary">
 NGƯỜI GIÁM HỘ
 </p>
 <p className="font-headline-md text-headline-md text-on-surface font-bold">
 {guardianName}
 </p>
 </div>
 </div>
 </div>

 {/* Action Cards Grid */}
 <div className="grid grid-cols-1 gap-gutter mb-xl">
 {/* Action 1: Xem giao ước */}
 <button 
 onClick={() => navigate('/parent-contract')}
 className="bg-surface-container-lowest rounded-2xl p-6 text-left shadow-[0_2px_12px_rgba(152,144,232,0.04)] hover:shadow-[0_4px_16px_rgba(152,144,232,0.08)] hover:-translate-y-1 transition-all duration-300 border border-surface-variant/30 hover:border-primary/20 flex flex-col justify-between h-full group cursor-pointer"
 >
 <div className="mb-4">
 <div className="w-12 h-12 rounded-full bg-secondary-container/50 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
 <span className="material-symbols-outlined text-2xl">handshake</span>
 </div>
 <h3 className="font-headline-md text-headline-md text-on-surface mb-2 font-bold">Xem giao ước</h3>
 <p className="font-body-md text-body-md text-on-surface-variant">Xem lại các mục tiêu học tập và quy tắc đã thống nhất.</p>
 </div>
 <div className="flex items-center text-primary font-label-md text-label-md font-semibold">
 <span>Chi tiết</span>
 <span className="material-symbols-outlined ml-1 text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
 </div>
 </button>

 {/* Action 2: Quản lý kết nối */}
 <button 
 onClick={() => setShowManageModal(true)}
 className="bg-surface-container-lowest rounded-2xl p-6 text-left shadow-[0_2px_12px_rgba(152,144,232,0.04)] hover:shadow-[0_4px_16px_rgba(152,144,232,0.08)] hover:-translate-y-1 transition-all duration-300 border border-surface-variant/30 hover:border-primary/20 flex flex-col justify-between h-full group cursor-pointer"
 >
 <div className="mb-4">
 <div className="w-12 h-12 rounded-full bg-surface-container-highest text-tertiary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
 <span className="material-symbols-outlined text-2xl">settings</span>
 </div>
 <h3 className="font-headline-md text-headline-md text-on-surface mb-2 font-bold">Quản lý kết nối</h3>
 <p className="font-body-md text-body-md text-on-surface-variant">Thay đổi quyền riêng tư hoặc hủy liên kết tài khoản.</p>
 </div>
 <div className="flex items-center text-tertiary font-label-md text-label-md font-semibold">
 <span>Cài đặt</span>
 <span className="material-symbols-outlined ml-1 text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
 </div>
 </button>
 </div>

 {/* Link to Parent Dashboard for preview */}
 <div className="bg-primary/5 rounded-2xl p-4 border border-primary/15 flex items-center justify-between">
 <div className="flex items-center gap-3">
 <span className="material-symbols-outlined text-primary">monitoring</span>
 <div>
 <p className="text-sm font-semibold text-on-surface">Xem Báo cáo của Phụ huynh</p>
 <p className="text-xs text-on-surface-variant">Xem giao diện phụ huynh nhìn thấy</p>
 </div>
 </div>
 <button 
 onClick={() => navigate('/parent/dashboard')}
 className="px-4 py-2 bg-primary text-white text-xs font-semibold rounded-full hover:bg-primary/90 transition-colors"
 >
 Mở Dashboard
 </button>
 </div>
 </main>

 {/* Manage Connection Modal */}
 {showManageModal && (
 <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
 <div className="bg-surface rounded-2xl max-w-md w-full p-6 shadow-2xl border border-surface-variant animate-fadeIn">
 <h3 className="font-headline-md font-bold text-on-surface mb-2">Quản lý kết nối phụ huynh</h3>
 <p className="text-sm text-on-surface-variant mb-6">
 Bạn có thể điều chỉnh quyền xem tiến độ hoặc ngắt kết nối với người giám hộ <strong>{guardianName}</strong>.
 </p>
 
 <div className="space-y-3 mb-6">
 <label className="flex items-center justify-between p-3 bg-surface-container rounded-xl text-sm cursor-pointer">
 <span>Chia sẻ lịch sử hoàn thành bài học</span>
 <input type="checkbox" defaultChecked className="accent-primary w-4 h-4 rounded" />
 </label>
 <label className="flex items-center justify-between p-3 bg-surface-container rounded-xl text-sm cursor-pointer">
 <span>Chia sẻ mục tiêu giao ước thưởng</span>
 <input type="checkbox" defaultChecked className="accent-primary w-4 h-4 rounded" />
 </label>
 </div>

 <div className="flex flex-col gap-2">
 <button 
 onClick={() => {
 setShowManageModal(false);
 navigate('/parent/connect');
 }}
 className="w-full py-2.5 text-error font-medium text-sm hover:bg-error-container/30 rounded-xl transition-colors"
 >
 Hủy liên kết với phụ huynh này
 </button>
 <button 
 onClick={() => setShowManageModal(false)}
 className="w-full py-3 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary/90 transition-colors"
 >
 Đóng
 </button>
 </div>
 </div>
 </div>
 )}
 </div>
 );
}
