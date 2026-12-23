import React, { useState } from 'react';
import { useNavigate } from 'react-router';

export default function NotificationPermissionScreen() {
 const navigate = useNavigate();
 const [permissionGranted, setPermissionGranted] = useState(false);

 const handleAllow = () => {
 setPermissionGranted(true);
 setTimeout(() => {
 navigate('/profile/notifications');
 }, 900);
 };

 return (
 <div className="bg-surface text-on-surface min-h-full flex flex-col font-sans selection:bg-primary-container selection:text-on-primary-container">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm flex justify-between items-center px-container-margin h-16 max-w-[1280px] mx-auto left-0 right-0">
 <div className="flex items-center">
 <button 
 onClick={() => navigate(-1)}
 aria-label="Go back" 
 className="p-2 -ml-2 rounded-full hover:bg-primary-container/20 transition-colors active:scale-95 duration-200"
 >
 <span className="material-symbols-outlined text-primary">arrow_back</span>
 </button>
 </div>
 <div 
 onClick={() => navigate('/home')}
 className="flex-1 flex justify-center cursor-pointer"
 >
 <h1 className="font-headline-md text-headline-md font-bold text-primary tracking-tight">RIVER</h1>
 </div>
 <div className="w-10"></div>
 </header>

 {/* Main Content Canvas */}
 <main className="flex-1 mt-16 px-container-margin py-xl flex flex-col items-center justify-center max-w-[600px] mx-auto w-full">
 <div className="w-full flex flex-col items-center text-center space-y-lg bg-surface-container-lowest p-8 rounded-[24px] shadow-[0_8px_32px_rgba(91,83,167,0.06)] border border-surface-container-highest animate-fadeIn">
 
 {/* Icon/Visual Indicator */}
 <div className="w-20 h-20 bg-primary-container/15 rounded-full flex items-center justify-center relative mb-sm shadow-inner">
 <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 notifications_active
 </span>
 {/* Star Accent */}
 <span className="material-symbols-outlined text-secondary text-2xl absolute -top-1 -right-1 rotate-12" style={{ fontVariationSettings:"'FILL' 1" }}>
 kid_star
 </span>
 </div>

 {/* Headers */}
 <div className="space-y-sm">
 <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">Cho phép thông báo?</h2>
 <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[400px]">
 Chúng tôi cần quyền gửi thông báo để bạn không bỏ lỡ các cập nhật quan trọng về tiến trình học tập.
 </p>
 </div>

 {permissionGranted && (
 <div className="w-full p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm font-medium flex items-center justify-center gap-2">
 <span className="material-symbols-outlined text-base">check_circle</span>
 Đã bật quyền thông báo thành công!
 </div>
 )}

 {/* Details List */}
 <ul className="w-full text-left space-y-md bg-surface-container-low p-6 rounded-2xl mt-md border border-surface-variant/30">
 <li className="flex items-start space-x-md">
 <span className="material-symbols-outlined text-primary mt-1" style={{ fontVariationSettings:"'FILL' 1" }}>
 check_circle
 </span>
 <div>
 <h4 className="font-label-md text-label-md text-on-surface font-semibold">Cập nhật ngay lập tức</h4>
 <p className="font-body-md text-body-md text-on-surface-variant">Nhận thông báo khi có bài học mới hoặc phản hồi.</p>
 </div>
 </li>
 <li className="flex items-start space-x-md">
 <span className="material-symbols-outlined text-primary mt-1" style={{ fontVariationSettings:"'FILL' 1" }}>
 check_circle
 </span>
 <div>
 <h4 className="font-label-md text-label-md text-on-surface font-semibold">Nhắc nhở học tập</h4>
 <p className="font-body-md text-body-md text-on-surface-variant">Giữ vững thói quen học tập với các lời nhắc nhẹ nhàng.</p>
 </div>
 </li>
 <li className="flex items-start space-x-md opacity-70">
 <span className="material-symbols-outlined text-outline mt-1">
 info
 </span>
 <div>
 <h4 className="font-label-md text-label-md text-on-surface font-semibold">Nếu từ chối</h4>
 <p className="font-body-md text-body-md text-on-surface-variant">Bạn sẽ phải kiểm tra ứng dụng thủ công để xem các cập nhật.</p>
 </div>
 </li>
 </ul>

 {/* Actions */}
 <div className="w-full pt-lg flex flex-col space-y-sm">
 <button 
 onClick={handleAllow}
 className="w-full bg-primary text-on-primary font-label-md text-label-md py-4 rounded-xl hover:bg-on-primary-fixed-variant transition-colors shadow-sm active:scale-[0.98] duration-200 font-semibold cursor-pointer"
 >
 Cho phép
 </button>
 <button 
 onClick={() => navigate('/profile/notifications')}
 className="w-full bg-transparent text-primary font-label-md text-label-md py-4 rounded-xl hover:bg-surface-container-low transition-colors active:scale-[0.98] duration-200 font-medium cursor-pointer"
 >
 Không, cảm ơn
 </button>
 </div>
 </div>
 </main>
 </div>
 );
}
