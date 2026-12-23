import React from 'react';
import { useNavigate } from 'react-router';

export default function WelcomeScreen() {
 const navigate = useNavigate();

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col antialiased selection:bg-primary-container selection:text-on-primary-container">
 <header className="sticky top-0 w-full z-50 bg-background/80 backdrop-blur-xl pt-safe-top">
 <div className="flex justify-center items-center px-gutter py-sm max-w-[1280px] mx-auto w-full">
 <img alt="RIVER Logo" className="h-8 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4capXBNQcbHV9DTqG1zfdkDmPeRebWA0X8BY8RRS9JyFMKeWIGU_ZPAi-JWTZkkkK0woM9Y8pDoEfiIGyrmCktnfZLl8VftpbSURdTbsVtWriB0qwYBMuG_f_KD5aJbizsTU6XOU49FjKgBVvJqJJbq5-tX-ak74LuG2paj3bdI5tf9CW118d7NC-5wW70EJV269AWJKQP898j-ds95qH1W1aRDvQ3nqV2-6Uye6Ujsiq33nqOkTz-Q" />
 </div>
 </header>
 <main className="flex-1 flex flex-col justify-center items-center px-container-margin py-xl max-w-[512px] mx-auto w-full mt-16 mb-16 relative overflow-hidden">
 <div className="absolute inset-0 pointer-events-none -z-10">
 <div className="subtle-wash"></div>
 </div>
 <div className="text-center z-10 w-full mb-12">
 <h1 className="w-full font-display-lg-mobile text-display-lg-mobile text-primary mb-sm">
 Chào mừng bạn đến với RIVER
 </h1>
 <p className="w-full font-body-lg text-body-lg text-on-surface-variant max-w-md mx-auto">
 Người bạn đồng hành thông minh trên hành trình học tập.
 </p>
 </div>
 <div className="w-full flex flex-col gap-sm z-10 mt-auto">
 <button onClick={() => navigate('/login')} className="w-full py-4 rounded-full bg-primary text-on-primary font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all shadow-sm shadow-primary/20">
 Bắt đầu ngay
 </button>
 <button onClick={() => navigate('/login')} className="w-full py-4 rounded-full bg-transparent text-primary font-label-md text-label-md hover:bg-surface-container-low active:scale-95 transition-all">
 Tôi đã có tài khoản
 </button>
 </div>
 </main>
 </div>
 );
}
