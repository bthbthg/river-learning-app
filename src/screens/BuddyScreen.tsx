import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';

export default function BuddyScreen() {
 const navigate = useNavigate();
 const location = useLocation();
 const [hasBuddies, setHasBuddies] = useState(!location.pathname.includes('empty'));
 const [invited, setInvited] = useState(false);

 const handleInvite = () => {
 setInvited(true);
 setTimeout(() => {
 setHasBuddies(true);
 setInvited(false);
 }, 600);
 };

 return (
 <div className="bg-surface font-body-md text-on-surface antialiased min-h-full flex flex-col selection:bg-primary-container selection:text-on-primary-container pb-28 pt-16">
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

 {/* State Switcher for Preview / Demonstration */}
 <div className="flex items-center gap-2">
 <button
 onClick={() => setHasBuddies(!hasBuddies)}
 className="text-[11px] font-bold px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-container-high text-primary transition-colors border border-outline-variant/30"
 >
 {hasBuddies ? 'Xem trạng thái trống' : 'Xem danh sách bạn'}
 </button>
 </div>
 </header>

 {!hasBuddies ? (
 /* Empty State */
 <main className="flex-1 flex flex-col items-center justify-center px-4 pt-12 pb-8 max-w-md mx-auto text-center w-full">
 {/* Abstract Visual Element */}
 <div className="relative w-40 h-40 mb-8 flex items-center justify-center">
 <div className="absolute inset-0 bg-primary-container/20 rounded-full blur-xl scale-110"></div>
 <div className="absolute w-32 h-32 bg-secondary-container/60 rounded-full -translate-x-2 -translate-y-2"></div>
 <div className="absolute w-28 h-28 bg-surface-variant rounded-full border border-dashed border-outline-variant translate-x-3 translate-y-3 flex items-center justify-center shadow-sm">
 <span className="material-symbols-outlined text-5xl text-outline/60">person_add</span>
 </div>
 </div>

 <h1 className="text-2xl font-bold text-on-surface mb-2">Bạn đồng hành</h1>
 <p className="text-base text-on-surface-variant mb-1 font-medium">Chưa có ai ở đây.</p>
 <p className="text-sm text-outline mb-8 max-w-[280px]">
 Bạn có thể mời một người bạn học cùng.
 </p>

 <div className="w-full flex flex-col gap-3 items-center max-w-[320px]">
 <button
 onClick={handleInvite}
 className="w-full bg-primary text-on-primary font-bold text-sm py-4 rounded-full shadow-sm hover:opacity-90 active:scale-95 transition-all duration-200"
 >
 {invited ? 'Đã gửi lời mời!' : 'Mời bạn'}
 </button>
 <button
 onClick={() => navigate('/home')}
 className="w-full bg-inverse-on-surface text-on-surface font-bold text-sm py-4 rounded-full hover:bg-surface-container transition-colors duration-200 active:scale-95"
 >
 Để sau
 </button>
 </div>
 </main>
 ) : (
 /* Active State */
 <main className="max-w-4xl mx-auto px-4 w-full space-y-8 mt-2">
 {/* Header Section */}
 <section className="text-center py-4">
 <h1 className="text-2xl font-bold text-primary mb-1.5">
 Bạn đồng hành
 </h1>
 <p className="text-sm text-on-surface-variant max-w-md mx-auto">
 Sự hiện diện tĩnh lặng, tiếp thêm động lực.
 </p>
 </section>

 {/* Buddies Grid */}
 <section className="grid grid-cols-1 gap-5">
 {/* Buddy 1: Minh */}
 <div className="bg-surface-container-lowest/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(152,144,232,0.06)] rounded-3xl p-6 flex flex-col items-center text-center relative overflow-hidden border border-surface-variant/60 group">
 <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-container/20 rounded-full blur-2xl"></div>

 {/* Avatar with breathing glow for active status */}
 <div className="relative mb-4">
 <div className="w-24 h-24 rounded-full flex items-center justify-center bg-surface-container-high z-10 relative shadow-[0_0_20px_rgba(91,83,167,0.3)]">
 <img
 className="w-20 h-20 rounded-full object-cover"
 alt="Minh"
 src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvqeTNVX_dFPqegBa8TTIMAnjK1uYCAmL617-mNkC1_GpKZ8tjmqIUSrCr8Ex-IKsWozgcezjOAy6yDEgviv1R5B8_PQEh3tYZ6oSNlZxoQy9nGvQsK-5163d0wQW9JHfGi3kyLNTQ25CDii7IZ4rwCGRGcqzFgyb08-he8DAPXCRrMdL72ZD2KfWtSECoPjKfruVQCvYtGEW11KSrMaDeVvNKkyaadBJPM4aTiZ4cPcud6RAbunG-OQ"
 />
 </div>
 {/* Status Indicator */}
 <div className="absolute bottom-0 right-0 w-6 h-6 bg-primary rounded-full border-2 border-surface flex items-center justify-center z-20 shadow-xs">
 <span className="material-symbols-outlined text-[14px] text-on-primary" style={{ fontVariationSettings:"'FILL' 1" }}>
 local_fire_department
 </span>
 </div>
 </div>

 <div className="z-10 flex flex-col items-center">
 <h2 className="text-xl font-bold text-on-surface mb-2">Minh</h2>
 <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-variant rounded-full mb-4">
 <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
 <span className="text-xs font-bold text-on-surface-variant">Đang tập trung</span>
 </div>
 <div className="text-xs text-on-surface-variant bg-surface/70 px-4 py-2.5 rounded-xl border border-outline-variant/30 flex items-center gap-1.5 shadow-2xs">
 <span className="material-symbols-outlined text-base text-primary">menu_book</span>
 <span>Minh đang học Toán</span>
 </div>
 </div>
 </div>

 {/* Buddy 2: Lan */}
 <div className="bg-surface-container-lowest/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(152,144,232,0.06)] rounded-3xl p-6 flex flex-col items-center text-center relative overflow-hidden border border-surface-variant/60 group opacity-90 hover:opacity-100 transition-opacity">
 {/* Avatar */}
 <div className="relative mb-4">
 <div className="w-24 h-24 rounded-full flex items-center justify-center bg-surface-container-high border-2 border-surface-variant z-10 relative">
 <img
 className="w-20 h-20 rounded-full object-cover grayscale-[15%]"
 alt="Lan"
 src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5Ou70rzToXz3ydxbobFOQyjQto3raSLe-NfBW4wXj_OvOjCIMw3vX9Xp51j2hqOjTjSpyezEb9GZKUTLEK0a5AdHhXMWq103641nd8hnwczyaePL3k41FhEnj4ChD7CtLd1EKR2CWzUq3kip9u0dqb6QkTKYhGoizEUf8LsJyPFc_vdOD9T4B3hkkxiY2ZMQo6sBGW_Y544vruyKi3mio4YDAftzH5GoIJB5rNaGVUy2T0ALkONEPnQ"
 />
 </div>
 {/* Status Indicator */}
 <div className="absolute bottom-0 right-0 w-6 h-6 bg-tertiary-container rounded-full border-2 border-surface flex items-center justify-center z-20">
 <span className="material-symbols-outlined text-[13px] text-on-tertiary-container">coffee</span>
 </div>
 </div>

 <div className="z-10 flex flex-col items-center">
 <h2 className="text-xl font-bold text-on-surface-variant mb-2">Lan</h2>
 <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container-highest rounded-full mb-4">
 <span className="w-2 h-2 rounded-full bg-tertiary-container"></span>
 <span className="text-xs font-bold text-on-surface-variant">Đang rảnh</span>
 </div>
 <p className="text-xs text-on-surface-variant/70 italic py-2">
 Hiện không có hoạt động
 </p>
 </div>
 </div>
 </section>

 {/* Limit / Privacy Hint */}
 <section className="text-center pt-6 border-t border-surface-variant/50 max-w-xl mx-auto flex flex-col items-center gap-2">
 <span className="material-symbols-outlined text-3xl text-outline-variant">
 group_add
 </span>
 <p className="text-xs text-on-surface-variant leading-relaxed">
 Giới hạn 2 bạn đồng hành để giữ không gian học tập yên tĩnh và tập trung nhất.
 </p>
 </section>
 </main>
 )}
 </div>
 );
}
