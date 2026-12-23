import React, { useState } from 'react';
import { useNavigate } from 'react-router';

export default function NotificationSettingsScreen() {
 const navigate = useNavigate();

 const [settings, setSettings] = useState({
 sessionReminder: true,
 buddyActivity: false,
 rewards: true,
 weeklySummary: false,
 });

 const toggleSetting = (key: keyof typeof settings) => {
 setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
 };

 return (
 <div className="font-body-md text-body-md antialiased min-h-full flex flex-col bg-background text-on-background selection:bg-primary-container pb-[80px]">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm flex justify-between items-center px-container-margin h-16 max-w-[1280px] mx-auto left-0 right-0">
 <div className="flex items-center gap-4">
 <button 
 onClick={() => navigate('/profile')}
 className="flex items-center justify-center p-2 rounded-full hover:bg-primary-container/20 transition-colors active:scale-95 duration-200 text-primary"
 >
 <span className="material-symbols-outlined">arrow_back</span>
 </button>
 <div 
 onClick={() => navigate('/home')}
 className="flex items-center gap-2 cursor-pointer"
 >
 <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 <h1 className="font-headline-md text-headline-md font-bold text-primary tracking-tight">RIVER</h1>
 </div>
 </div>
 <div></div>
 </header>

 {/* Main Content Area */}
 <main className="flex-grow pt-[104px] pb-24 px-container-margin max-w-3xl mx-auto w-full">
 {/* Header Section */}
 <div className="mb-xl text-center">
 <h2 className="font-display-lg-mobile text-display-lg-mobile text-on-surface mb-sm font-bold">Thông báo</h2>
 <p className="font-body-lg text-body-lg text-on-surface-variant">Quản lý cách chúng tôi liên lạc với bạn.</p>
 </div>

 {/* Notification Settings List */}
 <div className="space-y-sm bg-surface-container-lowest rounded-xl shadow-[0_4px_24px_rgba(152,144,232,0.06)] p-sm border border-surface-variant/50">
 {/* Item 1: Nhắc buổi học */}
 <div 
 onClick={() => toggleSetting('sessionReminder')}
 className="flex items-center justify-between p-gutter rounded-lg hover:bg-surface-container-low transition-colors duration-200 cursor-pointer"
 >
 <div className="flex items-center gap-gutter">
 <div className="w-10 h-10 rounded-full bg-secondary-container/50 flex items-center justify-center text-primary">
 <span className="material-symbols-outlined">schedule</span>
 </div>
 <div>
 <h3 className="font-headline-md text-headline-md text-on-surface mb-xs font-semibold">Nhắc buổi học</h3>
 <p className="font-body-md text-body-md text-on-surface-variant">Đừng bỏ lỡ các giờ học đã lên lịch.</p>
 </div>
 </div>
 {/* Custom Toggle Switch */}
 <div className="relative inline-block w-12 align-middle select-none">
 <div className={`w-12 h-6 rounded-full transition-colors duration-200 ease-in-out ${settings.sessionReminder ? 'bg-primary-container' : 'bg-surface-variant'}`}></div>
 <div className={`absolute top-0 w-6 h-6 rounded-full bg-surface-container-lowest border-4 transition-transform duration-200 ease-in-out flex items-center justify-center ${settings.sessionReminder ? 'right-0 border-primary-container' : 'left-0 border-outline-variant'}`}>
 {settings.sessionReminder && (
 <span className="material-symbols-outlined text-[14px] text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>check</span>
 )}
 </div>
 </div>
 </div>

 {/* Divider */}
 <hr className="border-surface-variant/50 mx-gutter" />

 {/* Item 2: Bạn đồng hành */}
 <div 
 onClick={() => toggleSetting('buddyActivity')}
 className="flex items-center justify-between p-gutter rounded-lg hover:bg-surface-container-low transition-colors duration-200 cursor-pointer"
 >
 <div className="flex items-center gap-gutter">
 <div className="w-10 h-10 rounded-full bg-secondary-container/50 flex items-center justify-center text-primary">
 <span className="material-symbols-outlined">group</span>
 </div>
 <div>
 <h3 className="font-headline-md text-headline-md text-on-surface mb-xs font-semibold">Bạn đồng hành</h3>
 <p className="font-body-md text-body-md text-on-surface-variant">Cập nhật hoạt động từ bạn bè.</p>
 </div>
 </div>
 {/* Custom Toggle Switch */}
 <div className="relative inline-block w-12 align-middle select-none">
 <div className={`w-12 h-6 rounded-full transition-colors duration-200 ease-in-out ${settings.buddyActivity ? 'bg-primary-container' : 'bg-surface-variant'}`}></div>
 <div className={`absolute top-0 w-6 h-6 rounded-full bg-surface-container-lowest border-4 transition-transform duration-200 ease-in-out flex items-center justify-center ${settings.buddyActivity ? 'right-0 border-primary-container' : 'left-0 border-outline-variant'}`}>
 {settings.buddyActivity && (
 <span className="material-symbols-outlined text-[14px] text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>check</span>
 )}
 </div>
 </div>
 </div>

 {/* Divider */}
 <hr className="border-surface-variant/50 mx-gutter" />

 {/* Item 3: Phần thưởng */}
 <div 
 onClick={() => toggleSetting('rewards')}
 className="flex items-center justify-between p-gutter rounded-lg hover:bg-surface-container-low transition-colors duration-200 cursor-pointer"
 >
 <div className="flex items-center gap-gutter">
 <div className="w-10 h-10 rounded-full bg-secondary-container/50 flex items-center justify-center text-primary">
 <span className="material-symbols-outlined">stars</span>
 </div>
 <div>
 <h3 className="font-headline-md text-headline-md text-on-surface mb-xs font-semibold">Phần thưởng</h3>
 <p className="font-body-md text-body-md text-on-surface-variant">Thông báo khi đạt thành tích mới.</p>
 </div>
 </div>
 {/* Custom Toggle Switch */}
 <div className="relative inline-block w-12 align-middle select-none">
 <div className={`w-12 h-6 rounded-full transition-colors duration-200 ease-in-out ${settings.rewards ? 'bg-primary-container' : 'bg-surface-variant'}`}></div>
 <div className={`absolute top-0 w-6 h-6 rounded-full bg-surface-container-lowest border-4 transition-transform duration-200 ease-in-out flex items-center justify-center ${settings.rewards ? 'right-0 border-primary-container' : 'left-0 border-outline-variant'}`}>
 {settings.rewards && (
 <span className="material-symbols-outlined text-[14px] text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>check</span>
 )}
 </div>
 </div>
 </div>

 {/* Divider */}
 <hr className="border-surface-variant/50 mx-gutter" />

 {/* Item 4: Tóm tắt tuần */}
 <div 
 onClick={() => toggleSetting('weeklySummary')}
 className="flex items-center justify-between p-gutter rounded-lg hover:bg-surface-container-low transition-colors duration-200 cursor-pointer"
 >
 <div className="flex items-center gap-gutter">
 <div className="w-10 h-10 rounded-full bg-secondary-container/50 flex items-center justify-center text-primary">
 <span className="material-symbols-outlined">summarize</span>
 </div>
 <div>
 <h3 className="font-headline-md text-headline-md text-on-surface mb-xs font-semibold">Tóm tắt tuần</h3>
 <p className="font-body-md text-body-md text-on-surface-variant">Báo cáo tiến độ học tập hàng tuần.</p>
 </div>
 </div>
 {/* Custom Toggle Switch */}
 <div className="relative inline-block w-12 align-middle select-none">
 <div className={`w-12 h-6 rounded-full transition-colors duration-200 ease-in-out ${settings.weeklySummary ? 'bg-primary-container' : 'bg-surface-variant'}`}></div>
 <div className={`absolute top-0 w-6 h-6 rounded-full bg-surface-container-lowest border-4 transition-transform duration-200 ease-in-out flex items-center justify-center ${settings.weeklySummary ? 'right-0 border-primary-container' : 'left-0 border-outline-variant'}`}>
 {settings.weeklySummary && (
 <span className="material-symbols-outlined text-[14px] text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>check</span>
 )}
 </div>
 </div>
 </div>

 {/* Divider */}
 <hr className="border-surface-variant/50 mx-gutter" />

 {/* Permission Card Callout */}
 <div className="p-gutter flex flex-col justify-between gap-4 bg-primary-container/10 rounded-xl m-4 border border-primary-container/30">
 <div className="flex items-center gap-3">
 <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 notifications_active
 </span>
 <div>
 <p className="text-sm font-semibold text-on-surface">Cấp quyền thông báo trình duyệt</p>
 <p className="text-xs text-on-surface-variant">Cho phép RIVER gửi thông báo đẩy để không bỏ lỡ buổi học</p>
 </div>
 </div>
 <button
 onClick={() => navigate('/notifications/permission')}
 className="px-5 py-2.5 bg-primary text-white text-xs font-semibold rounded-full hover:bg-primary/90 transition-all shadow-sm active:scale-95 text-center cursor-pointer whitespace-nowrap"
 >
 Cấp quyền ngay
 </button>
 </div>
 </div>
 </main>
 </div>
 );
}
