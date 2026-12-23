import React from 'react';
import { useNavigate } from 'react-router';
import { signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';

export default function ProfileScreen() {
 const navigate = useNavigate();
 const { user, profile } = useAuth();

 const handleSignOut = async () => {
 try {
 if ((import.meta as any).env.DEV) {
 localStorage.removeItem('river_mock_dev_user');
 }
 await signOut(auth);
 navigate('/login');
 } catch (e) {
 console.error("Sign out error", e);
 }
 };

 const displayName = profile?.displayName || user?.displayName || 'Minh';

 return (
 <div className="bg-background text-on-background antialiased min-h-full flex flex-col pt-[88px] pb-[100px] font-sans selection:bg-primary-container selection:text-on-primary-container">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm flex justify-between items-center px-container-margin h-16 w-full max-w-[1280px] mx-auto left-0 right-0">
 <button 
 onClick={() => navigate('/home')}
 className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary-container/20 transition-colors active:scale-95 duration-200"
 >
 <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 </button>
 <h1 
 onClick={() => navigate('/home')}
 className="font-headline-md text-headline-md font-bold text-primary tracking-tight cursor-pointer"
 >
 RIVER
 </h1>
 <div className="w-10 h-10"></div>
 </header>

 {/* Main Content Canvas */}
 <main className="flex-grow w-full max-w-[600px] mx-auto px-gutter space-y-xl animate-[fadeIn_0.5s_ease-out]">
 {/* Profile Header Section */}
 <section className="flex flex-col items-center justify-center pt-md pb-sm relative">
 <div className="relative mb-4">
 <div className="w-24 h-24 rounded-full bg-secondary-container flex items-center justify-center border-4 border-surface shadow-sm overflow-hidden">
 <img 
 className="w-full h-full object-cover" 
 alt="Minh" 
 src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"
 />
 </div>
 {/* Star Accent */}
 <div className="absolute -right-2 -bottom-1 bg-surface rounded-full p-1 shadow-sm">
 <div className="bg-primary-container text-on-primary-container w-8 h-8 rounded-full flex items-center justify-center">
 <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings:"'FILL' 1" }}>star</span>
 </div>
 </div>
 </div>
 <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-bold">
 {displayName}
 </h2>
 <p className="font-body-md text-body-md text-on-surface-variant mt-1">14 tuổi</p>
 </section>

 {/* Settings Groups */}
 <div className="space-y-md">
 {/* Group 1: Personalization */}
 <div className="bg-surface-container-lowest rounded-2xl shadow-[0_4px_24px_rgba(152,144,232,0.06)] overflow-hidden border border-surface-variant/30">
 <h3 className="font-label-md text-label-md text-primary uppercase tracking-wider px-md pt-md pb-sm font-bold">
 Cá nhân hóa
 </h3>
 <div className="flex flex-col">
 {/* Sở thích */}
 <button 
 onClick={() => navigate('/profile/interests')}
 className="flex items-center justify-between px-md py-4 border-b border-surface-container-high last:border-0 w-full text-left hover:bg-surface-container-low transition-colors duration-200"
 >
 <div className="flex items-center gap-md">
 <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
 <span className="material-symbols-outlined">favorite</span>
 </div>
 <span className="font-body-lg text-body-lg text-on-surface font-medium">Sở thích</span>
 </div>
 <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
 </button>

 {/* Cách bạn học */}
 <button 
 onClick={() => navigate('/profile/learning-style')}
 className="flex items-center justify-between px-md py-4 border-b border-surface-container-high last:border-0 w-full text-left hover:bg-surface-container-low transition-colors duration-200"
 >
 <div className="flex items-center gap-md">
 <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
 <span className="material-symbols-outlined">accessibility_new</span>
 </div>
 <span className="font-body-lg text-body-lg text-on-surface font-medium">Cách bạn học</span>
 </div>
 <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
 </button>

 {/* Âm thanh & Nhạc nền */}
 <button 
 onClick={() => navigate('/profile/music')}
 className="flex items-center justify-between px-md py-4 border-b border-surface-container-high last:border-0 w-full text-left hover:bg-surface-container-low transition-colors duration-200"
 >
 <div className="flex items-center gap-md">
 <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
 <span className="material-symbols-outlined">graphic_eq</span>
 </div>
 <span className="font-body-lg text-body-lg text-on-surface font-medium">Âm thanh & Nhạc nền</span>
 </div>
 <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
 </button>

 {/* Ngôn ngữ */}
 <button 
 onClick={() => navigate('/profile/language')}
 className="flex items-center justify-between px-md py-4 border-b border-surface-container-high last:border-0 w-full text-left hover:bg-surface-container-low transition-colors duration-200"
 >
 <div className="flex items-center gap-md">
 <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
 <span className="material-symbols-outlined">translate</span>
 </div>
 <span className="font-body-lg text-body-lg text-on-surface font-medium">Ngôn ngữ</span>
 </div>
 <div className="flex items-center gap-2">
 <span className="font-body-md text-body-md text-on-surface-variant">Tiếng Việt</span>
 <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
 </div>
 </button>
 </div>
 </div>

 {/* Group 2: Integrations */}
 <div className="bg-surface-container-lowest rounded-2xl shadow-[0_4px_24px_rgba(152,144,232,0.06)] overflow-hidden border border-surface-variant/30">
 <h3 className="font-label-md text-label-md text-primary uppercase tracking-wider px-md pt-md pb-sm font-bold">
 Kết nối
 </h3>
 <div className="flex flex-col">
 {/* Google Calendar */}
 <button 
 onClick={() => navigate('/profile/calendar')}
 className="flex items-center justify-between px-md py-4 border-b border-surface-container-high last:border-0 w-full text-left hover:bg-surface-container-low transition-colors duration-200"
 >
 <div className="flex items-center gap-md">
 <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
 <span className="material-symbols-outlined">calendar_month</span>
 </div>
 <span className="font-body-lg text-body-lg text-on-surface font-medium">Google Calendar</span>
 </div>
 <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
 </button>

 {/* Phụ huynh */}
 <button 
 onClick={() => navigate('/parent/connect')}
 className="flex items-center justify-between px-md py-4 border-b border-surface-container-high last:border-0 w-full text-left hover:bg-surface-container-low transition-colors duration-200"
 >
 <div className="flex items-center gap-md">
 <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
 <span className="material-symbols-outlined">family_restroom</span>
 </div>
 <span className="font-body-lg text-body-lg text-on-surface font-medium">Phụ huynh</span>
 </div>
 <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
 </button>
 </div>
 </div>

 {/* Group 3: App Settings */}
 <div className="bg-surface-container-lowest rounded-2xl shadow-[0_4px_24px_rgba(152,144,232,0.06)] overflow-hidden border border-surface-variant/30 mb-lg">
 <h3 className="font-label-md text-label-md text-primary uppercase tracking-wider px-md pt-md pb-sm font-bold">
 Hệ thống
 </h3>
 <div className="flex flex-col">
 {/* Thông báo */}
 <button 
 onClick={() => navigate('/profile/notifications')}
 className="flex items-center justify-between px-md py-4 border-b border-surface-container-high last:border-0 w-full text-left hover:bg-surface-container-low transition-colors duration-200"
 >
 <div className="flex items-center gap-md">
 <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
 <span className="material-symbols-outlined">notifications</span>
 </div>
 <span className="font-body-lg text-body-lg text-on-surface font-medium">Thông báo</span>
 </div>
 <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
 </button>

 {/* Tài khoản */}
 <button 
 onClick={() => navigate('/profile/account')}
 className="flex items-center justify-between px-md py-4 border-b border-surface-container-high last:border-0 w-full text-left hover:bg-surface-container-low transition-colors duration-200"
 >
 <div className="flex items-center gap-md">
 <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
 <span className="material-symbols-outlined">manage_accounts</span>
 </div>
 <span className="font-body-lg text-body-lg text-on-surface font-medium">Tài khoản</span>
 </div>
 <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
 </button>
 </div>
 </div>

 {/* Logout Button */}
 <div className="flex justify-center pb-xl pt-2">
 <button 
 onClick={handleSignOut}
 className="px-8 py-3 rounded-full border border-outline-variant text-on-surface-variant font-label-md text-label-md hover:bg-surface-container transition-colors active:scale-95 duration-200"
 >
 Đăng xuất
 </button>
 </div>
 </div>
 </main>
 </div>
 );
}
