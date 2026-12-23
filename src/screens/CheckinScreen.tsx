import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

export default function CheckinScreen() {
 const [energy, setEnergy] = useState<number>(50);
 const [time, setTime] = useState<number>(10);
 const navigate = useNavigate();

 const handleComplete = async () => {
 let energyLevel = 'med';
 if (energy < 33) energyLevel = 'low';
 if (energy > 66) energyLevel = 'high';

 if (auth.currentUser) {
 try {
 await addDoc(collection(db, 'checkIns'), {
 userId: auth.currentUser.uid,
 energyLevel: energyLevel,
 availableMinutes: time,
 createdAt: serverTimestamp()
 });
 } catch (err) {
 console.warn('Could not save check-in to Firestore:', err);
 }
 }
 
 // Save latest check-in to localStorage
 try {
 localStorage.setItem('river_latest_checkin', JSON.stringify({
 energyLevel: energyLevel === 'med' ? 'medium' : energyLevel,
 availableMinutes: time,
 timestamp: Date.now()
 }));
 } catch (e) {
 console.warn('Error saving latest check-in to localStorage:', e);
 }
 
 // Forward actual selected values to the result screen
 const navState = { energyLevel, availableMinutes: time };

 if (energyLevel === 'low') {
 navigate('/home/low-energy', { state: navState });
 } else {
 navigate('/checkin/result', { state: navState });
 }
 };

 const TIME_OPTIONS = [
 { value: 5, label: '5 phút', icon: 'timer' },
 { value: 10, label: '10 phút', icon: 'timelapse' },
 { value: 20, label: '20 phút', icon: 'schedule' },
 { value: 30, label: '30 phút+', icon: 'more_time' },
 ];

 return (
 <div className="bg-background text-on-background min-h-full relative overflow-x-hidden antialiased font-body-md">
 <div className="absolute inset-0 pointer-events-none z-0">
 <div className="subtle-wash"></div>
 </div>
 
 <main className="relative z-10 w-full max-w-[512px] mx-auto min-h-full flex flex-col px-md py-lg">
 <header className="flex justify-between items-center mb-xl w-full">
 <div className="w-10 h-10 flex items-center justify-center bg-surface-container rounded-full shadow-sm text-primary">
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 </div>
 <button onClick={() => navigate('/home/rest')} className="text-on-surface-variant font-label-md text-label-md px-4 py-2 rounded-full hover:bg-surface-container-high transition-colors">
 Hôm nay mệt
 </button>
 </header>

 <div className="flex-1 w-full flex flex-col space-y-xl mt-4">
 <section className="w-full flex flex-col space-y-md animate-fade-in-up">
 <h1 className="w-full font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
 Hôm nay bạn có bao nhiêu năng lượng cho việc học?
 </h1>
 <div className="w-full bg-surface-container-lowest rounded-3xl p-lg shadow-[0_8px_32px_rgba(152,144,232,0.06)] border border-outline-variant/20 mt-sm">
 <div className="flex justify-between items-center px-2 mb-4 text-primary">
 <span className="material-symbols-outlined text-3xl opacity-50">battery_1_bar</span>
 <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings:"'FILL' 1" }}>battery_5_bar</span>
 <span className="material-symbols-outlined text-3xl text-error opacity-80" style={{ fontVariationSettings:"'FILL' 1" }}>local_fire_department</span>
 </div>
 <div className="slider-wrapper my-6">
 <div className="slider-fill" id="energyFill" style={{ width: `${energy}%` }}></div>
 <input 
 id="energySlider" 
 max="100" 
 min="0" 
 type="range" 
 value={energy}
 onChange={(e) => setEnergy(parseInt(e.target.value))}
 className="w-full appearance-none bg-transparent relative z-10" 
 />
 </div>
 <div className="flex justify-between text-on-surface-variant font-label-md text-label-md px-1">
 <span>Thấp</span>
 <span>Vừa phải</span>
 <span>Rất cao</span>
 </div>
 </div>
 </section>

 <section className="flex flex-col space-y-md animate-fade-in-up" style={{ animationDelay: '100ms' }}>
 <h2 className="font-headline-md text-headline-md text-on-surface mt-lg">
 Hôm nay bạn có bao nhiêu thời gian?
 </h2>
 <div className="grid grid-cols-2 gap-4 mt-sm">
 {TIME_OPTIONS.map((opt) => {
 const isSelected = time === opt.value;
 return (
 <button 
 key={opt.value}
 onClick={() => setTime(opt.value)}
 className={`group flex flex-col items-center justify-center p-md rounded-2xl transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:bg-primary-container focus:text-on-primary-container h-24 ${
 isSelected 
 ? 'bg-primary-container text-on-primary-container border border-primary-container shadow-[0_4px_16px_rgba(152,144,232,0.2)]'
 : 'bg-surface-container border border-transparent hover:border-primary-container'
 }`}
 >
 <span className={`material-symbols-outlined mb-2 transition-colors ${isSelected ? 'text-primary' : 'text-on-surface-variant group-focus:text-primary group-hover:text-primary'}`}>{opt.icon}</span>
 <span className={`font-label-md text-label-md ${isSelected ? 'font-bold' : 'text-on-surface'}`}>{opt.label}</span>
 </button>
 );
 })}
 </div>
 </section>
 </div>

 <div className="mt-auto pt-xl pb-safe">
 <button onClick={handleComplete} className="w-full bg-primary hover:bg-primary/90 text-on-primary font-label-md text-label-md py-4 rounded-full shadow-[0_8px_24px_rgba(91,83,167,0.25)] transition-transform active:scale-95 flex items-center justify-center space-x-2">
 <span>Bắt đầu học</span>
 <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
 </button>
 </div>
 </main>
 </div>
 );
}
