import React from 'react';
import { useNavigate } from 'react-router';

export default function ParentInviteSentScreen() {
 const navigate = useNavigate();

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col items-center font-sans antialiased selection:bg-primary-container selection:text-on-primary-container">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm flex justify-between items-center px-container-margin h-16 w-full max-w-[1280px] mx-auto">
 <div 
 onClick={() => navigate('/home')}
 className="flex items-center gap-2 cursor-pointer"
 >
 <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 <span className="font-headline-md text-headline-md font-bold text-primary tracking-tight">RIVER</span>
 </div>
 <div className="flex items-center">
 <button 
 onClick={() => navigate('/profile')}
 className="p-2 rounded-full hover:bg-primary-container/20 transition-colors"
 >
 <span className="material-symbols-outlined text-on-surface-variant">close</span>
 </button>
 </div>
 </header>

 {/* Main Content */}
 <main className="flex-grow flex flex-col items-center justify-center w-full max-w-[1280px] px-container-margin pt-[80px] pb-xl">
 <div className="bg-surface-container-lowest rounded-2xl shadow-lg p-8 flex flex-col items-center text-center max-w-md w-full relative overflow-hidden border border-surface-variant animate-fadeIn">
 {/* Subtle Star Background Element */}
 <div className="absolute -top-12 -right-12 text-secondary-container/30 opacity-50 select-none pointer-events-none">
 <span className="material-symbols-outlined text-[160px]" style={{ fontVariationSettings:"'FILL' 1" }}>stars</span>
 </div>

 {/* Icon */}
 <div className="w-24 h-24 rounded-full bg-surface-container-high flex items-center justify-center mb-lg relative z-10 shadow-sm">
 <span className="material-symbols-outlined text-[48px] text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>
 mark_email_read
 </span>
 </div>

 {/* Copy */}
 <h1 className="font-headline-lg text-headline-lg text-on-surface mb-sm relative z-10 font-bold">
 Đã gửi lời mời.
 </h1>
 <p className="font-body-lg text-body-lg text-on-surface-variant mb-xl relative z-10">
 Chờ phụ huynh xác nhận.
 </p>

 {/* Actions */}
 <div className="flex flex-col gap-md w-full relative z-10">
 <button 
 onClick={() => {
 // Navigate to connected preview state for demonstration
 navigate('/parent/connected');
 }}
 className="w-full bg-primary text-on-primary font-label-md text-label-md py-3.5 px-6 rounded-full hover:bg-primary/90 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-95 duration-200 font-semibold"
 >
 Xem trạng thái đã kết nối
 </button>
 <button 
 onClick={() => navigate('/parent/connect')}
 className="w-full bg-transparent text-primary font-label-md text-label-md py-3.5 px-6 rounded-full hover:bg-primary-container/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-95 duration-200"
 >
 Gửi lại lời mời
 </button>
 <button 
 onClick={() => navigate('/profile')}
 className="w-full text-on-surface-variant text-sm py-2 hover:text-primary transition-colors"
 >
 Để sau
 </button>
 </div>
 </div>
 </main>
 </div>
 );
}
