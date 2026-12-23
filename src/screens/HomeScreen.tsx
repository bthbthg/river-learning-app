import React, { useEffect, useState } from 'react';
import { useAuth } from '../lib/AuthContext';
import { useNavigate } from 'react-router';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { differenceInDays, startOfDay } from 'date-fns';
import { RiverHeroVisual } from '../components/RiverVisuals';

export default function HomeScreen() {
 const { user, profile } = useAuth();
 const navigate = useNavigate();
 const [streak, setStreak] = useState(0);
 const [loadingStreak, setLoadingStreak] = useState(true);

 useEffect(() => {
 if (!user) return;
 const fetchCheckIns = async () => {
 try {
 const q = query(collection(db, 'checkIns'), where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
 const snapshot = await getDocs(q);
 if (snapshot.empty) { setStreak(0); setLoadingStreak(false); return; }

 const dates: Date[] = [];
 snapshot.forEach((doc) => {
 const data = doc.data();
 if (data.createdAt) dates.push(startOfDay(data.createdAt.toDate()));
 });
 if (dates.length === 0) { setLoadingStreak(false); return; }

 const uniqueDates = Array.from(new Set(dates.map(d => d.getTime()))).map(time => new Date(time));
 let currentStreak = 0;
 const today = startOfDay(new Date());

 const daysSinceLastCheckin = differenceInDays(today, uniqueDates[0]);
 if (daysSinceLastCheckin > 1) {
 setStreak(0);
 } else {
 currentStreak = 1;
 for (let i = 1; i < uniqueDates.length; i++) {
 const diff = differenceInDays(uniqueDates[i - 1], uniqueDates[i]);
 if (diff === 1) currentStreak++;
 else break;
 }
 setStreak(currentStreak);
 }
 } catch (error) {
 console.error(error);
 } finally {
 setLoadingStreak(false);
 }
 };
 fetchCheckIns();
 }, [user]);

 return (
 <div className="min-h-full pb-8 flex flex-col bg-background text-on-background">
 <header className="sticky top-0 w-full z-50 bg-background/80 backdrop-blur-xl transition-all duration-300 pt-safe-top">
 <div className="flex justify-between items-center px-gutter py-sm mx-auto w-full">
 <div className="flex items-center gap-sm">
 <span className="material-symbols-outlined text-primary text-[28px] font-bold" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 <span className="font-display-lg-mobile text-display-lg-mobile font-bold text-primary tracking-tighter">RIVER</span>
 </div>
 <button aria-label="Notifications" className="p-2 rounded-full text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 duration-200">
 <span className="material-symbols-outlined">notifications</span>
 </button>
 </div>
 </header>

 <main className="flex-grow pt-4 px-gutter w-full space-y-lg">
 <section className="flex flex-col gap-sm animate-fade-in-up">
 <div className="space-y-xs">
 <h1 className="font-headline-lg text-headline-lg-mobile text-on-background flex items-center gap-2">
 Chào {profile?.displayName?.split(' ')[0] ||"Bạn"} <span className="text-primary text-2xl">✦</span>
 </h1>
 <p className="font-body-lg text-body-lg text-on-surface-variant">Hôm nay bạn có khoảng 20 phút cho việc học.</p>
 </div>
 <div className="w-full flex justify-center mt-2">
 <RiverHeroVisual className="w-full max-w-[280px] h-20 opacity-90" />
 </div>
 </section>

 {/* Primary Core Feature Banner: Document Transformation */}
 <section>
 <div 
 onClick={() => navigate('/materials')} 
 className="bg-gradient-to-br from-primary-container/40 via-surface-container-low to-secondary-container/30 rounded-3xl p-lg border border-primary/20 shadow-ambient active:scale-[0.98] transition-all duration-300 cursor-pointer flex flex-col items-start gap-md group"
 >
 <div className="flex flex-col gap-3">
 <div className="flex items-center gap-3">
 <div className="w-12 h-12 rounded-2xl bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-md">
 <span className="material-symbols-outlined text-2xl">auto_stories</span>
 </div>
 <div className="flex flex-col">
 <span className="px-2.5 py-0.5 bg-primary text-on-primary rounded-full text-[10px] font-bold uppercase tracking-wider self-start mb-1">Trọng tâm</span>
 <h3 className="font-headline-md text-on-surface">Đưa tài liệu vào RIVER</h3>
 </div>
 </div>
 <p className="text-sm text-on-surface-variant w-full">
 Dán tài liệu học tập để RIVER tự động thấu hiểu, chia nhỏ, tạo quiz, hoặc sơ đồ tư duy.
 </p>
 </div>
 <button 
 onClick={(e) => { e.stopPropagation(); navigate('/materials'); }}
 className="w-full py-3 mt-2 rounded-full bg-primary text-on-primary font-label-md text-sm shadow-md hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2"
 >
 <span>Vào xưởng tài liệu</span>
 <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
 </button>
 </div>
 </section>

 <section className="space-y-md">
 <h2 className="font-label-md text-label-md text-outline uppercase tracking-wider">LUỒNG HỌC HÔM NAY</h2>
 <div className="bg-surface-container-lowest rounded-3xl p-lg shadow-ambient-lg border border-surface-variant/50 relative overflow-hidden active:scale-[0.98] transition-transform duration-300">
 <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary-container/20 rounded-full blur-3xl"></div>
 <div className="relative z-10 flex flex-col gap-md">
 <div className="space-y-sm">
 <div className="flex items-center gap-sm">
 <span className="px-3 py-1 bg-[#EAD3E6] text-on-secondary-fixed-variant rounded-full font-label-md text-xs font-semibold uppercase tracking-wide">Toán</span>
 <span className="text-on-surface-variant font-body-md text-sm flex items-center gap-1">
 <span className="material-symbols-outlined text-[16px]">schedule</span> 15 phút
 </span>
 </div>
 <h3 className="font-headline-md text-headline-md-mobile text-on-surface">Thử thách thực tế</h3>
 <p className="font-body-md text-sm text-on-surface-variant">Áp dụng kiến thức toán học vào một vấn đề thực tế thú vị.</p>
 </div>
 <div className="flex flex-col gap-3 mt-2">
 <button onClick={() => navigate('/lesson/demo-math')} className="w-full py-3.5 bg-primary text-on-primary rounded-full font-label-md text-sm active:scale-95 transition-all shadow-md shadow-primary/20 cursor-pointer">
 Bắt đầu
 </button>
 <button onClick={() => navigate('/personal-time')} className="text-primary font-label-md text-sm active:opacity-70 transition-opacity cursor-pointer flex items-center justify-center gap-1 py-2">
 <span className="material-symbols-outlined text-[18px]">self_improvement</span>
 <span>Khoảng nghỉ tự do</span>
 </button>
 </div>
 </div>
 </div>
 </section>

 <section className="space-y-md">
 <h2 className="font-label-md text-label-md text-outline uppercase tracking-wider flex items-center gap-2">
 DÀNH CHO BẠN
 </h2>
 <div className="flex flex-col gap-md">
 <div onClick={() => navigate('/explore/curiosity/fish')} className="bg-surface-container-low rounded-2xl p-md flex flex-row items-center gap-4 active:scale-[0.98] transition-transform duration-300 cursor-pointer shadow-ambient">
 <div className="w-12 h-12 rounded-full bg-primary-container/30 flex items-center justify-center text-primary shrink-0">
 <span className="material-symbols-outlined">water</span>
 </div>
 <div className="flex-1">
 <h4 className="font-body-lg text-base text-on-surface font-medium leading-tight mb-1">Vì sao cá có thể nhìn tốt dưới nước?</h4>
 <span className="text-on-surface-variant font-label-md text-xs flex items-center gap-1">
 <span className="material-symbols-outlined text-[14px]">timer</span> 2p
 </span>
 </div>
 </div>
 
 <div onClick={() => navigate('/quick-challenge')} className="bg-secondary-container/30 rounded-2xl p-md flex flex-row items-center gap-4 active:scale-[0.98] transition-transform duration-300 cursor-pointer shadow-ambient">
 <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shrink-0">
 <span className="material-symbols-outlined">receipt_long</span>
 </div>
 <div className="flex-1">
 <h4 className="font-body-lg text-base text-on-surface font-medium leading-tight mb-1">Bạn có chia đều hóa đơn này không?</h4>
 <span className="text-on-surface-variant font-label-md text-xs flex items-center gap-1">
 <span className="material-symbols-outlined text-[14px]">timer</span> 3p
 </span>
 </div>
 </div>
 
 <div onClick={() => navigate('/explore')} className="bg-tertiary-fixed/30 rounded-2xl p-md flex flex-row items-center gap-4 active:scale-[0.98] transition-transform duration-300 cursor-pointer shadow-ambient">
 <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm shrink-0">
 <span className="material-symbols-outlined">photo_camera</span>
 </div>
 <div className="flex-1">
 <h4 className="font-body-lg text-base text-on-surface font-medium leading-tight mb-1">Chụp một vật quanh bạn</h4>
 <span className="text-on-surface-variant font-label-md text-xs flex items-center gap-1">
 <span className="material-symbols-outlined text-[14px]">timer</span> 2p
 </span>
 </div>
 </div>
 </div>
 </section>

 <section className="flex flex-col gap-md pb-lg">
 <div className="bg-surface-container-lowest rounded-2xl p-md shadow-ambient border border-surface-variant/30 flex flex-row justify-between items-center w-full">
 <div className="flex flex-col">
 <h2 className="font-label-md text-label-md text-outline uppercase tracking-wider text-xs mb-1">NHỊP HỌC</h2>
 <span className="font-body-md text-sm text-on-surface-variant">Kỷ lục hiện tại của bạn</span>
 </div>
 <div className="flex items-baseline gap-1 text-primary bg-primary/10 px-4 py-2 rounded-xl">
 <span className="font-stat-number text-3xl">{loadingStreak ? '-' : streak}</span>
 <span className="font-headline-md text-sm text-on-surface-variant">/7 ngày</span>
 </div>
 </div>

 <div className="bg-surface-container-lowest rounded-2xl p-md shadow-ambient border border-surface-variant/30 flex flex-row justify-between items-center w-full">
 <div className="flex flex-col">
 <h2 className="font-label-md text-label-md text-outline uppercase tracking-wider text-xs mb-1">BẠN ĐỒNG HÀNH</h2>
 <span className="font-body-md text-sm text-on-surface-variant">Đang tập trung</span>
 </div>
 <div className="relative">
 <div className="w-12 h-12 rounded-full bg-[#DFEAF7] flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
 <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDzQt0Al8vH6jcrZWnrEA2ejyOx1V7l5cmyVvScLpQousVR5DSiSsWA__PaW7cBKrztMgPPKXInN5AWDg8CmIZfSeutQH5cFg_l_xMBcVBWZMcz6YiJBcY0OjRlO_roAil362kIcU8MpArm-jwZY-9B_vbHMBXqrw-1-BP-TXNWyBnjDAgLr2YpZdkmLxG6BcASsdtrKiBto8WvHC_UNmPpqH1WjmquNDGNWVI8tbinLpqxj9RR7a1SQ" />
 </div>
 <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
 </div>
 </div>
 </section>
 </main>
 </div>
 );
}
