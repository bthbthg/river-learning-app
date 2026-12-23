import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { googleIntegration, IntegrationState } from '../services/GoogleIntegrationService';
import GoogleAuthModal from '../components/GoogleAuthModal';
import { useAuth } from '../lib/AuthContext';

export default function CalendarIntegrationScreen() {
 const navigate = useNavigate();
 const { user } = useAuth();
 const [workspaceState, setWorkspaceState] = useState<IntegrationState>(googleIntegration.getState());
 const [showAuthModal, setShowAuthModal] = useState(false);
 const [syncSuccess, setSyncSuccess] = useState(false);

 const email = user?.email || 'habachthuy1912@gmail.com';

 useEffect(() => {
 const unsub = googleIntegration.subscribe(setWorkspaceState);
 return () => unsub();
 }, []);

 const handleConnect = () => {
 if (workspaceState.calendar.connected) {
 setSyncSuccess(true);
 setTimeout(() => navigate('/profile'), 1500);
 } else {
 setShowAuthModal(true);
 }
 };

 const handleConfirmAuth = async () => {
 try {
 await googleIntegration.connectService('calendar', email);
 setShowAuthModal(false);
 setSyncSuccess(true);
 setTimeout(() => navigate('/calendar/connected'), 800);
 } catch {
 setShowAuthModal(false);
 navigate('/calendar/error');
 }
 };

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col relative overflow-hidden font-sans selection:bg-primary-container selection:text-on-primary-container">
 {/* Ambient Background Elements */}
 <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
 <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary-container opacity-10 rounded-full blur-[100px]"></div>
 <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-secondary-container opacity-20 rounded-full blur-[120px]"></div>
 </div>

 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm">
 <div className="flex justify-between items-center px-container-margin h-16 w-full max-w-[1280px] mx-auto">
 <div 
 onClick={() => navigate('/home')}
 className="flex items-center gap-sm cursor-pointer hover:bg-primary-container/20 transition-colors active:scale-95 duration-200 rounded-full p-2 -ml-2"
 >
 <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 <span className="font-headline-md text-headline-md font-bold text-primary tracking-tight">RIVER</span>
 </div>
 <div className="flex items-center">
 <button 
 onClick={() => navigate(-1)}
 className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-primary-container/20 transition-colors active:scale-95 duration-200"
 >
 <span className="material-symbols-outlined">close</span>
 </button>
 </div>
 </div>
 </header>

 {/* Main Content */}
 <main className="flex-grow flex flex-col items-center justify-center pt-24 pb-16 px-container-margin z-10 w-full max-w-3xl mx-auto min-h-[calc(100vh-64px)]">
 {/* Icon Container */}
 <div className="relative mb-xl w-32 h-32 flex items-center justify-center">
 {/* Decorative Star Accent (Back) */}
 <span className="material-symbols-outlined absolute -top-4 -right-4 text-primary opacity-20 text-4xl transform rotate-12" style={{ fontVariationSettings:"'FILL' 1" }}>
 star
 </span>
 
 <div className="w-24 h-24 bg-surface-container-high rounded-3xl flex items-center justify-center shadow-[0_8px_32px_rgba(91,83,167,0.08)] border border-outline-variant/30 relative z-10">
 <span className="material-symbols-outlined text-primary text-5xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 calendar_today
 </span>
 </div>

 {/* Decorative Star Accent (Front) */}
 <span className="material-symbols-outlined absolute bottom-0 left-0 text-secondary-container text-2xl transform -rotate-12 z-20 drop-shadow-sm" style={{ fontVariationSettings:"'FILL' 1" }}>
 star
 </span>
 </div>

 {/* Typography */}
 <h1 className="font-headline-lg text-headline-lg text-center text-on-surface mb-sm font-bold max-w-xl">
 Đưa các buổi học của RIVER vào lịch của bạn.
 </h1>
 <p className="font-body-lg text-body-lg text-on-surface-variant text-center max-w-lg mb-xl leading-relaxed">
 Đồng bộ hóa liền mạch với Google Calendar để bạn không bao giờ bỏ lỡ buổi học nào. Quản lý thời gian hiệu quả ngay từ lịch cá nhân.
 </p>

 <div className="bg-primary/5 border border-primary/20 p-4 rounded-2xl mb-xl max-w-lg text-xs text-primary text-center">
 💡 Lưu ý: Hệ thống đang chạy ở chế độ mô phỏng cục bộ. Đồng bộ lịch Google thực tế yêu cầu cấu hình OAuth client ID.
 </div>

 {syncSuccess && (
 <div className="mb-6 px-6 py-3 bg-primary-container/20 border border-primary-container text-primary rounded-full text-sm font-medium flex items-center gap-2 animate-fadeIn">
 <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings:"'FILL' 1" }}>check_circle</span>
 Đã kết nối và đồng bộ lịch học với Google Calendar thành công!
 </div>
 )}

 {/* Actions */}
 <div className="flex flex-col w-full gap-gutter">
 <button 
 onClick={handleConnect}
 className="bg-primary text-on-primary font-label-md text-label-md py-4 px-8 rounded-xl shadow-[0_4px_16px_rgba(91,83,167,0.15)] hover:bg-on-primary-fixed-variant transition-colors duration-200 active:scale-95 flex items-center justify-center gap-2 w-full"
 >
 {workspaceState.calendar.connected ? 'Đã kết nối Calendar' : 'Kết nối Calendar'}
 </button>
 <button 
 onClick={() => navigate('/profile')}
 className="bg-surface-container text-on-surface font-label-md text-label-md py-4 px-8 rounded-xl hover:bg-surface-container-highest transition-colors duration-200 active:scale-95 flex items-center justify-center w-full border border-outline-variant/20"
 >
 Để sau
 </button>
 </div>
 </main>

 {/* Google Auth Modal */}
 <GoogleAuthModal 
 isOpen={showAuthModal}
 serviceName="calendar"
 onClose={() => setShowAuthModal(false)}
 onConfirm={handleConfirmAuth}
 />
 </div>
 );
}
