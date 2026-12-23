import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { googleIntegration } from '../services/GoogleIntegrationService';
import { lyriaMusicService } from '../services/LyriaMusicService';
import GoogleAuthModal from '../components/GoogleAuthModal';

export default function WeeklyScheduleScreen() {
 const navigate = useNavigate();
 const [isSyncing, setIsSyncing] = useState(false);
 const [syncStatus, setSyncStatus] = useState<string | null>(null);
 const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

 useEffect(() => {
 lyriaMusicService.onRouteContext('Reflection');
 }, []);

 const scheduleItems = [
 { day: 'T2', title: 'Toán', desc: 'Đại số tuyến tính & Hình học không gian', duration: '20p' },
 { day: 'T3', title: 'Tiếng Anh', desc: 'Luyện nghe IELTS - Task 1', duration: '15p' },
 { day: 'T4', title: 'Nghỉ ngơi', desc: 'Nạp lại năng lượng tinh thần', duration: '0p', isRest: true },
 { day: 'T5', title: 'Ngữ văn', desc: 'Phân tích tác phẩm văn học', duration: '20p' },
 { day: 'T6', title: 'Lập trình', desc: 'Cơ bản về Python & Thuật toán', duration: '15p' },
 ];

 const handleSyncCalendar = async () => {
 const wsState = googleIntegration.getState();
 if (!wsState.calendar.connected) {
 setIsAuthModalOpen(true);
 return;
 }

 setIsSyncing(true);
 setSyncStatus(null);
 try {
 const formattedItems = scheduleItems
 .filter(item => !item.isRest)
 .map(item => ({
 title: `[RIVER] Học ${item.title}`,
 date: '2026-09-01',
 time: '19:30',
 durationMinutes: parseInt(item.duration, 10) || 20,
 description: `${item.desc} (Kế hoạch học tập cá nhân hóa trên RIVER)`
 }));

 const res = await googleIntegration.syncWeeklyPlannerToCalendar(formattedItems);
 setSyncStatus(`Đã đồng bộ ${res.syncedCount} phiên học vào Google Calendar của bạn!`);
 } catch (err: any) {
 setSyncStatus(err?.message || 'Có lỗi khi đồng bộ Calendar.');
 } finally {
 setIsSyncing(false);
 }
 };

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col font-body-md antialiased pb-36">
 <header className="pt-12 pb-6 px-gutter max-w-2xl mx-auto w-full">
 <button onClick={() => navigate('/planner/setup')} className="mb-6 flex items-center text-primary font-label-md hover:opacity-80">
 <span className="material-symbols-outlined mr-2">arrow_back</span>
 Quay lại
 </button>
 <h1 className="font-display-lg-mobile text-primary tracking-tighter text-display-lg-mobile font-bold">Luồng học tuần này</h1>
 <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">Dựa trên mục tiêu của bạn, đây là lịch trình được đề xuất.</p>
 </header>

 <main className="flex-grow px-gutter max-w-2xl mx-auto w-full space-y-4">
 {syncStatus && (
 <div className="p-4 bg-primary-container/30 border border-primary/20 rounded-2xl flex items-center gap-3 text-xs text-on-surface animate-in fade-in duration-200">
 <span className="material-symbols-outlined text-primary text-xl">event_available</span>
 <span className="flex-1 font-medium">{syncStatus}</span>
 <button onClick={() => setSyncStatus(null)} className="text-on-surface-variant hover:text-on-surface">
 <span className="material-symbols-outlined text-base">close</span>
 </button>
 </div>
 )}

 <div className="space-y-4 relative">
 <div className="absolute left-[31px] top-6 bottom-6 w-0.5 bg-surface-variant -z-10 hidden"></div>

 {scheduleItems.map((item, idx) => (
 item.isRest ? (
 <div key={idx} className="bg-surface-variant/30 rounded-xl p-4 border border-surface-variant/50 flex items-center gap-4 opacity-70">
 <div className="flex-shrink-0 w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-on-surface-variant font-bold">{item.day}</div>
 <div className="flex-grow flex items-center gap-2">
 <span className="material-symbols-outlined text-on-surface-variant">self_improvement</span>
 <h3 className="font-headline-md text-headline-md-mobile text-on-surface-variant">{item.title}</h3>
 </div>
 </div>
 ) : (
 <div key={idx} className="bg-surface-container-lowest rounded-xl p-4 shadow-ambient-sm border border-surface-variant flex items-center gap-4">
 <div className="flex-shrink-0 w-12 h-12 bg-primary-container/20 rounded-full flex items-center justify-center text-primary font-bold">{item.day}</div>
 <div className="flex-grow">
 <h3 className="font-headline-md text-headline-md-mobile text-on-background">{item.title}</h3>
 <p className="font-body-md text-body-md text-on-surface-variant">{item.desc}</p>
 </div>
 <div className="text-right">
 <span className="bg-secondary-container text-on-secondary-container font-label-md text-label-md px-3 py-1 rounded-full">{item.duration}</span>
 </div>
 </div>
 )
 ))}
 </div>
 </main>

 <div className="fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-md shadow-[0_-4px_24px_0_rgba(152,144,232,0.08)] p-gutter flex flex-col gap-sm">
 <div className="max-w-2xl mx-auto w-full flex flex-col gap-sm pb-safe">
 <button onClick={() => navigate('/home')} className="w-full bg-primary text-on-primary rounded-full py-4 font-headline-md text-body-lg active:scale-95 transition-transform duration-200">
 Xác nhận
 </button>
 <div className="flex gap-sm">
 <button onClick={() => navigate('/planner/setup')} className="flex-1 bg-surface-container text-primary rounded-full py-3 font-label-md text-label-md flex items-center justify-center gap-2 active:scale-95 transition-transform duration-200">
 <span className="material-symbols-outlined text-[18px]">edit</span>
 Chỉnh lại
 </button>
 <button 
 onClick={handleSyncCalendar} 
 disabled={isSyncing}
 className="flex-1 bg-surface-container text-primary rounded-full py-3 font-label-md text-label-md flex items-center justify-center gap-2 active:scale-95 transition-transform duration-200 disabled:opacity-50"
 >
 <span className="material-symbols-outlined text-[18px]">
 {isSyncing ? 'sync' : 'calendar_month'}
 </span>
 <span>{isSyncing ? 'Đang đồng bộ...' : 'Đồng bộ Calendar'}</span>
 </button>
 </div>
 </div>
 </div>

 {/* Google Auth Modal */}
 {isAuthModalOpen && (
 <GoogleAuthModal
 isOpen={isAuthModalOpen}
 serviceName="calendar"
 onClose={() => setIsAuthModalOpen(false)}
 onConfirm={async () => {
 await googleIntegration.connectService('calendar');
 setIsAuthModalOpen(false);
 handleSyncCalendar();
 }}
 />
 )}
 </div>
 );
}
