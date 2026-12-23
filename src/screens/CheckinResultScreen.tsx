import React from 'react';
import { useNavigate, useLocation } from 'react-router';

export default function CheckinResultScreen() {
 const navigate = useNavigate();
 const location = useLocation();
 
 // Read actual values forwarded from CheckinScreen
 const state = (location.state as { energyLevel?: string; availableMinutes?: number }) || {};
 const availableMinutes = state.availableMinutes || 10;
 const energyLevel = state.energyLevel || 'med';
 
 // Calculate activity count based on available time
 const activityCount = availableMinutes <= 5 ? 2 : availableMinutes <= 10 ? 4 : 6;
 
 // Determine learning mode suggestion based on energy
 const modeSuggestion = energyLevel === 'high' 
 ? 'Phân tích chuyên sâu (Gợi ý)' 
 : energyLevel === 'low'
 ? 'Ôn tập nhẹ nhàng (Gợi ý)'
 : 'Học cân bằng (Gợi ý)';

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col items-center justify-center p-gutter antialiased">
 <div className="w-full max-w-md bg-surface-container-lowest rounded-xl shadow-lg p-lg flex flex-col gap-lg text-center border border-surface-container-highest">
 <div className="flex flex-col items-center gap-sm">
 <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center text-primary mb-md">
 <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings:"'FILL' 1" }}>check_circle</span>
 </div>
 <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">Cảm ơn nhé.</h1>
 <p className="font-body-md text-body-md text-on-surface-variant">RIVER sẽ điều chỉnh buổi học hôm nay.</p>
 </div>

 <div className="grid grid-cols-2 gap-md text-left mt-sm">
 <div className="bg-surface-container p-md rounded-lg flex flex-col gap-xs">
 <span className="material-symbols-outlined text-primary text-xl">schedule</span>
 <span className="font-label-md text-label-md text-on-surface-variant">Thời gian</span>
 <span className="font-body-lg text-body-lg font-semibold text-on-surface">{availableMinutes} phút</span>
 </div>
 <div className="bg-surface-container p-md rounded-lg flex flex-col gap-xs">
 <span className="material-symbols-outlined text-primary text-xl">extension</span>
 <span className="font-label-md text-label-md text-on-surface-variant">Nội dung</span>
 <span className="font-body-lg text-body-lg font-semibold text-on-surface">{activityCount} hoạt động</span>
 </div>
 <div className="bg-surface-container p-md rounded-lg flex flex-col gap-xs col-span-2">
 <div className="flex items-center gap-sm mb-xs">
 <span className="material-symbols-outlined text-secondary text-xl">psychology</span>
 <span className="font-label-md text-label-md text-on-surface-variant">Chế độ học tập</span>
 </div>
 <span className="font-body-lg text-body-lg font-semibold text-on-surface">{modeSuggestion}</span>
 </div>
 </div>

 <div className="flex flex-col gap-sm mt-md">
 <button onClick={() => navigate('/checkin/adjusting')} className="w-full bg-primary text-on-primary font-label-md text-label-md py-md rounded-full hover:opacity-90 active:scale-95 transition-all flex justify-center items-center gap-sm">
 <span>Xem luồng học</span>
 <span className="material-symbols-outlined text-sm">arrow_forward</span>
 </button>
 <button onClick={() => navigate('/checkin')} className="w-full bg-surface-container-high text-primary font-label-md text-label-md py-md rounded-full hover:bg-surface-container-highest active:scale-95 transition-all">
 Đổi thời lượng
 </button>
 </div>
 </div>
 </div>
 );
}
