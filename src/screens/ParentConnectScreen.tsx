import React, { useState } from 'react';
import { useNavigate } from 'react-router';

export default function ParentConnectScreen() {
 const navigate = useNavigate();
 const [invited, setInvited] = useState(false);
 const [showInviteModal, setShowInviteModal] = useState(false);
 const [parentEmail, setParentEmail] = useState('');

 const handleInvite = (e: React.FormEvent) => {
 e.preventDefault();
 if (!parentEmail) return;
 setShowInviteModal(false);
 navigate('/parent/invite-sent');
 };

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col font-sans selection:bg-primary-container selection:text-on-primary-container pb-[80px]">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm transition-all duration-300">
 <div className="flex justify-between items-center px-container-margin h-16 w-full max-w-[1280px] mx-auto">
 <button 
 onClick={() => navigate('/profile')}
 aria-label="Go back" 
 className="text-primary hover:bg-primary-container/20 transition-colors active:scale-95 duration-200 p-2 rounded-full flex items-center justify-center"
 >
 <span className="material-symbols-outlined">arrow_back</span>
 </button>
 <h1 className="font-headline-md text-headline-md font-bold text-primary tracking-tight">Kết nối phụ huynh</h1>
 <div className="w-10"></div>
 </div>
 </header>

 {/* Main Content Canvas */}
 <main className="flex-grow pt-[104px] pb-[120px] px-container-margin w-full max-w-[768px] mx-auto flex flex-col items-center justify-center">
 {/* Connection Status Card */}
 <div className="w-full bg-surface-container-lowest rounded-2xl shadow-[0_8px_32px_rgba(152,144,232,0.08)] p-xl flex flex-col items-center text-center relative overflow-hidden border border-surface-variant/40">
 {/* Decorative Star Accent */}
 <div className="absolute top-lg right-lg text-primary-container opacity-50">
 <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings:"'FILL' 1" }}>star</span>
 </div>
 <div className="absolute bottom-lg left-lg text-secondary-container opacity-30">
 <span className="material-symbols-outlined text-[48px]" style={{ fontVariationSettings:"'FILL' 1" }}>star</span>
 </div>

 {/* Icon */}
 <div className="w-24 h-24 rounded-full bg-surface-container-high flex items-center justify-center mb-lg relative z-10">
 <span className="material-symbols-outlined text-[40px] text-tertiary-container">family_restroom</span>
 </div>

 {/* Content */}
 <h2 className="font-headline-md text-headline-md text-on-surface mb-sm relative z-10 font-bold">
 {invited ? 'Đã gửi lời mời' : 'Chưa kết nối'}
 </h2>
 <p className="font-body-lg text-body-lg text-on-surface-variant mb-xl max-w-md relative z-10">
 {invited 
 ? `Lời mời kết nối đã được gửi đến ${parentEmail}. Phụ huynh có thể xem nhịp học và ký hợp đồng thưởng sau khi chấp nhận.`
 : 'Bạn chưa kết nối tài khoản phụ huynh. Mời họ tham gia để cùng theo dõi tiến trình học tập của bạn.'}
 </p>

 {/* Actions */}
 <div className="flex flex-col w-full gap-md relative z-10 max-w-xs">
 <button 
 onClick={() => setShowInviteModal(true)}
 className="w-full bg-primary text-on-primary font-label-md text-label-md py-4 px-lg rounded-full hover:bg-primary/90 transition-colors shadow-[0_4px_12px_rgba(91,83,167,0.15)] active:scale-95 duration-200 flex items-center justify-center gap-2"
 >
 <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings:"'FILL' 1" }}>person_add</span>
 {invited ? 'Mời lại hoặc thêm phụ huynh' : 'Mời phụ huynh'}
 </button>
 <button 
 onClick={() => navigate('/parent-contract')}
 className="w-full bg-transparent border border-outline-variant text-on-surface-variant font-label-md text-label-md py-4 px-lg rounded-full hover:bg-surface-container-low transition-colors active:scale-95 duration-200"
 >
 Xem giao ước phụ huynh
 </button>
 </div>
 </div>
 </main>

 {/* Invite Modal */}
 {showInviteModal && (
 <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
 <div className="bg-surface rounded-2xl max-w-md w-full p-6 shadow-2xl border border-surface-variant animate-fadeIn">
 <h3 className="font-headline-md font-bold text-on-surface mb-2">Mời phụ huynh tham gia</h3>
 <p className="text-sm text-on-surface-variant mb-4">Nhập email hoặc số điện thoại của phụ huynh để gửi liên kết kết nối.</p>
 <form onSubmit={handleInvite}>
 <input 
 type="email" 
 required 
 placeholder="phuhuynh@example.com" 
 value={parentEmail}
 onChange={(e) => setParentEmail(e.target.value)}
 className="w-full p-3.5 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary mb-6" 
 />
 <div className="flex justify-end gap-3">
 <button type="button" onClick={() => setShowInviteModal(false)} className="px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-container transition-colors">Hủy</button>
 <button type="submit" className="px-5 py-2 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">Gửi lời mời</button>
 </div>
 </form>
 </div>
 </div>
 )}
 </div>
 );
}
