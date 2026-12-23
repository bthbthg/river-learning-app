import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { doc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';
import { UserPreferences } from '../types';
import { adaptiveLearningService } from '../services/AdaptiveLearningService';

export default function OnboardingScreen() {
 const [step, setStep] = useState(1);
 const [prefs, setPrefs] = useState<UserPreferences>({ subjects: [], learningStyles: [] });
 const navigate = useNavigate();
 const { user } = useAuth();

 const handleNext = async () => {
 if (step < 3) {
 setStep(step + 1);
 } else {
 // Sync with adaptive learning service
 adaptiveLearningService.updateProfile({
 readingSupport: prefs.learningStyles.includes('read') ? 'gentle' : 'off',
 audioSupport: prefs.learningStyles.includes('audio') ? 'strong' : 'off',
 agencySupport: prefs.learningStyles.includes('challenge') ? 'strong' : 'gentle',
 attentionSupport: 'gentle',
 });

 const activeUid = auth.currentUser?.uid || user?.uid;
 if (activeUid) {
 try {
 await updateDoc(doc(db, 'users', activeUid), {
 ageRange: prefs.ageRange,
 subjects: prefs.subjects,
 learningStyles: prefs.learningStyles,
 onboardingCompleted: true
 });
 } catch (err) {
 console.warn("Could not update Firestore profile on onboarding completion:", err);
 if ((import.meta as any).env.DEV) {
 const localKey = `river_mock_dev_profile_${activeUid}`;
 const local = localStorage.getItem(localKey);
 if (local) {
 try {
 const parsed = JSON.parse(local);
 parsed.onboardingCompleted = true;
 parsed.ageRange = prefs.ageRange;
 parsed.subjects = prefs.subjects;
 parsed.learningStyles = prefs.learningStyles;
 localStorage.setItem(localKey, JSON.stringify(parsed));
 } catch (e) {}
 }
 }
 }
 }
 navigate('/checkin');
 }
 };

 const handleBack = () => {
 if (step > 1) setStep(step - 1);
 };

 const canProceed = () => {
 if (step === 1) return !!prefs.ageRange;
 if (step === 2) return prefs.subjects.length > 0;
 if (step === 3) return prefs.learningStyles.length > 0;
 return false;
 };

 if (step === 1) {
 return (
 <div className="bg-background text-on-background min-h-full flex flex-col font-body-md overflow-x-hidden relative selection:bg-primary-container selection:text-on-primary-container">
 <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
 <svg className="absolute top-0 right-0 -mr-[20%] -mt-[10%] w-[80vw] h-[80vw] max-w-[600px] max-h-[600px] opacity-20 text-primary-fixed" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
 <path d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.3,-46.3C90.8,-33.5,96.9,-18,97.1,-2.4C97.3,13.2,91.6,29.1,81.6,42.1C71.6,55.1,57.3,65.2,42.1,72.6C26.9,80,10.8,84.7,-4.8,83.9C-20.4,83.1,-35.6,76.8,-49.2,67.8C-62.8,58.8,-74.8,47.1,-82.1,33.1C-89.4,19.1,-92.1,2.8,-88.4,-11.9C-84.7,-26.6,-74.6,-39.7,-62.3,-50.2C-50,-60.7,-35.5,-68.6,-21.1,-73.4C-6.7,-78.2,7.6,-79.9,22.1,-78.5C36.6,-77.1,44.7,-76.4,44.7,-76.4Z" fill="currentColor" transform="translate(100 100)"></path>
 </svg>
 <svg className="absolute bottom-0 left-0 -ml-[30%] -mb-[20%] w-[100vw] h-[100vw] max-w-[800px] max-h-[800px] opacity-[0.15] text-tertiary-fixed" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
 <path d="M39.9,-65.7C52.7,-58.5,64.7,-49.7,73.1,-38.1C81.5,-26.5,86.3,-12.1,86.7,2.3C87.1,16.7,83.1,31.1,74.5,43.4C65.9,55.7,52.7,65.9,38.3,71.2C23.9,76.5,8.3,76.9,-6.2,74.1C-20.7,71.3,-34.1,65.3,-46.8,56.7C-59.5,48.1,-71.5,36.9,-78.1,23.1C-84.7,9.3,-85.9,-7.1,-80.6,-21.3C-75.3,-35.5,-63.5,-47.5,-50.3,-54.6C-37.1,-61.7,-22.5,-63.9,-8.8,-63.9C4.9,-63.9,19.8,-61.7,39.9,-65.7Z" fill="currentColor" transform="translate(100 100)"></path>
 </svg>
 </div>
 <header className="w-full max-w-[1280px] mx-auto px-gutter py-md flex items-center justify-between z-10 relative">
 <button onClick={handleBack} aria-label="Quay lại" className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-variant transition-colors active:scale-95 opacity-0 pointer-events-none">
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 0, 'wght' 400" }}>arrow_back</span>
 </button>
 <div aria-valuemax={100} aria-valuemin={0} aria-valuenow={33} className="flex-grow max-w-[200px] mx-md h-2 bg-surface-variant rounded-full overflow-hidden" role="progressbar">
 <div className="h-full bg-primary rounded-full transition-all duration-700 ease-out" style={{ width: '33.33%' }}></div>
 </div>
 <div className="w-10"></div>
 </header>
 <main className="flex-grow flex flex-col items-center justify-center px-gutter py-xl z-10 relative max-w-[512px] mx-auto w-full">
 <div className="w-full text-center mb-2xl">
 <h1 className="font-display-lg-mobile text-display-lg-mobile text-on-background tracking-tighter">Bạn đang ở độ tuổi nào?</h1>
 <p className="font-body-lg text-body-lg text-on-surface-variant mt-sm">Hãy cho chúng tôi biết để RIVER có thể cá nhân hóa lộ trình học cho bạn.</p>
 </div>
 <div className="w-full flex flex-col gap-md">
 {['10 - 12', '13 - 15', '16 - 18', 'Trên 18'].map((age) => (
 <button 
 key={age}
 onClick={() => setPrefs({ ...prefs, ageRange: age })}
 className={`option-card w-full text-left px-lg py-5 rounded-2xl border-2 font-headline-md flex items-center justify-between focus:outline-none focus:ring-4 focus:ring-primary-fixed ${
 prefs.ageRange === age ? 'bg-primary-container border-primary text-on-primary-container shadow-[0_4px_20px_-4px_rgba(152,144,232,0.3)] scale-[1.02]' : 'bg-surface border-surface-variant text-on-surface'
 }`}
 >
 <span>{age}</span>
 <span className={`material-symbols-outlined transition-colors duration-300 check-icon ${prefs.ageRange === age ? 'text-primary' : 'text-transparent'}`} style={{ fontVariationSettings:"'FILL' 1" }}>check_circle</span>
 </button>
 ))}
 </div>
 </main>
 <footer className="w-full max-w-[512px] mx-auto p-gutter pb-xl z-10 relative mt-auto">
 <button 
 onClick={handleNext}
 disabled={!canProceed()} 
 className={`w-full py-4 rounded-full font-headline-md transition-all duration-300 flex items-center justify-center gap-sm ${
 canProceed() ? 'bg-primary text-on-primary shadow-ambient active:scale-95 hover:opacity-90 cursor-pointer' : 'bg-surface-variant text-on-surface-variant opacity-70 cursor-not-allowed pointer-events-none'
 }`}
 >
 Tiếp tục
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'wght' 600" }}>arrow_forward</span>
 </button>
 </footer>
 </div>
 );
 }

 if (step === 2) {
 const subjects = [
 { id: 'math', label: 'Toán', icon: 'calculate' },
 { id: 'lit', label: 'Văn', icon: 'menu_book' },
 { id: 'eng', label: 'Anh', icon: 'language' },
 { id: 'phy', label: 'Lý', icon: 'science' },
 { id: 'chem', label: 'Hóa', icon: 'experiment' },
 { id: 'bio', label: 'Sinh', icon: 'biotech' },
 { id: 'explore', label: 'Khám phá', icon: 'explore', colSpan2: true },
 ];
 return (
 <div className="bg-background text-on-background min-h-full flex flex-col relative overflow-hidden">
 <div className="absolute inset-0 bg-gradient-to-br from-surface-container-low via-background to-secondary-container opacity-30 pointer-events-none -z-10"></div>
 <header className="flex items-center px-gutter py-md max-w-[1280px] mx-auto w-full relative z-10">
 <button onClick={handleBack} className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant hover:bg-surface-variant transition-colors group">
 <span className="material-symbols-outlined text-[20px] group-hover:-translate-x-0.5 transition-transform">arrow_back</span>
 </button>
 <div className="flex-1 mx-lg">
 <div className="h-2 bg-surface-variant rounded-full w-full overflow-hidden flex shadow-sm">
 <div className="h-full bg-primary-container w-2/3 rounded-full relative">
 <div className="absolute inset-0 bg-white/20 w-full rounded-full animate-pulse"></div>
 </div>
 </div>
 <p className="font-label-md text-label-md text-outline mt-xs text-center">Bước 2/3</p>
 </div>
 <div className="w-10"></div>
 </header>
 <main className="flex-1 flex flex-col max-w-[768px] mx-auto w-full px-gutter pt-xl pb-32 relative z-10">
 <div className="mb-xl text-center">
 <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-background mb-sm">
 Bạn quan tâm đến môn học nào?
 </h1>
 <p className="font-body-md text-body-md text-on-surface-variant">
 Chọn các môn học để chúng tôi cá nhân hóa trải nghiệm của bạn.
 </p>
 </div>
 <div className="grid grid-cols-2 gap-md">
 {subjects.map(subj => {
 const isSelected = prefs.subjects.includes(subj.id);
 return (
 <label key={subj.id} className={`cursor-pointer group relative h-32 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow ${subj.colSpan2 ? 'col-span-2 ' : ''}`}>
 <input 
 type="checkbox" 
 className="peer sr-only" 
 checked={isSelected}
 onChange={() => {
 const newSubjects = isSelected 
 ? prefs.subjects.filter(s => s !== subj.id)
 : [...prefs.subjects, subj.id];
 setPrefs({ ...prefs, subjects: newSubjects });
 }}
 />
 <div className={`absolute inset-0 border rounded-xl transition-colors chip-transition ${isSelected ? 'bg-primary-container border-primary shadow-[inset_0_0_0_1px_rgba(91,83,167,0.2)]' : 'bg-surface border-outline-variant'}`}></div>
 <div className="absolute inset-0 flex flex-col items-center justify-center p-md z-10">
 <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-sm group-hover:scale-110 transition-transform ${isSelected ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-primary'}`}>
 <span className="material-symbols-outlined text-[24px]">{subj.icon}</span>
 </div>
 <span className={`font-headline-md text-label-md text-center ${isSelected ? 'text-on-primary-container' : 'text-on-surface'}`}>{subj.label}</span>
 </div>
 </label>
 );
 })}
 </div>
 </main>
 <footer className="fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-md shadow-[0_-4px_24px_0_rgba(152,144,232,0.08)] p-gutter z-50 rounded-t-2xl flex justify-center">
 <div className="max-w-[768px] w-full flex justify-end">
 <button 
 onClick={handleNext}
 disabled={!canProceed()}
 className={`w-full px-8 py-4 font-headline-md text-headline-md rounded-full transition-all flex items-center justify-center gap-2 ${
 canProceed() ? 'bg-primary text-on-primary hover:bg-surface-tint active:scale-95 shadow-md hover:shadow-lg' : 'bg-surface-variant text-on-surface-variant opacity-70 cursor-not-allowed'
 }`}
 >
 <span>Tiếp tục</span>
 <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
 </button>
 </div>
 </footer>
 </div>
 );
 }

 // Step 3
 const stylesList = [
 { id: 'read', label: 'Đọc tài liệu', icon: 'menu_book', color: 'bg-surface-container text-primary' },
 { id: 'video', label: 'Xem video', icon: 'play_circle', color: 'bg-secondary-container text-secondary' },
 { id: 'audio', label: 'Nghe podcast', icon: 'headphones', color: 'bg-tertiary-container text-on-tertiary-container' },
 { id: 'challenge', label: 'Thử thách', icon: 'emoji_events', color: 'bg-surface-variant text-primary' },
 ];

 return (
 <div className="min-h-full flex flex-col items-center antialiased bg-background text-on-background">
 <header className="w-full max-w-[448px] mx-auto px-gutter py-lg flex items-center justify-between z-50 bg-background/80 backdrop-blur-xl">
 <button onClick={handleBack} aria-label="Go back" className="p-2 rounded-full hover:bg-surface-variant transition-colors flex items-center justify-center text-on-surface-variant">
 <span className="material-symbols-outlined">arrow_back</span>
 </button>
 <div className="flex-1 mx-lg max-w-[120px]">
 <div className="h-2 w-full bg-surface-variant rounded-full overflow-hidden relative">
 <div className="h-full bg-primary rounded-full" style={{ width: '100%' }}></div>
 <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-primary" style={{ fontSize: '10px', marginRight: '-2px' }}>star</span>
 </div>
 <div className="text-center mt-1">
 <span className="font-label-md text-label-md text-on-surface-variant">3/3</span>
 </div>
 </div>
 <div className="w-10"></div>
 </header>
 <main className="flex-1 w-full max-w-[448px] mx-auto px-gutter py-xl flex flex-col justify-center pb-[120px]">
 <div className="mb-xl text-center">
 <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary mb-md tracking-tighter">
 Bạn thích học như thế nào?
 </h1>
 <p className="font-body-md text-body-md text-on-surface-variant">
 Chọn phương pháp phù hợp nhất với phong cách của bạn. Có thể chọn nhiều.
 </p>
 </div>
 <div className="grid gap-md">
 {stylesList.map(style => {
 const isSelected = prefs.learningStyles.includes(style.id);
 return (
 <button 
 key={style.id}
 onClick={() => {
 const newStyles = isSelected 
 ? prefs.learningStyles.filter(s => s !== style.id)
 : [...prefs.learningStyles, style.id];
 setPrefs({ ...prefs, learningStyles: newStyles });
 }}
 className={`option-card w-full flex items-center p-md border rounded-xl ambient-shadow hover:bg-surface-container-low text-left ${isSelected ? 'selected' : 'bg-surface border-outline-variant/30'}`}
 >
 <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-md ${isSelected ? 'bg-transparent text-on-primary-container' : style.color}`}>
 <span className="material-symbols-outlined">{style.icon}</span>
 </div>
 <div className="flex-1">
 <span className={`option-text font-body-lg text-body-lg ${isSelected ? 'text-on-primary-container font-semibold' : 'text-on-surface'}`}>{style.label}</span>
 </div>
 <span className={`material-symbols-outlined transition-opacity check-icon ${isSelected ? 'text-primary opacity-100' : 'text-outline-variant opacity-0'}`} style={{ fontVariationSettings: isSelected ?"'FILL' 1" :"'FILL' 0" }}>check_circle</span>
 </button>
 );
 })}
 </div>
 </main>
 <footer className="fixed bottom-0 w-full max-w-[448px] mx-auto p-gutter pb-[calc(16px+env(safe-area-inset-bottom))] bg-background/90 backdrop-blur-md z-50">
 <button 
 onClick={handleNext}
 disabled={!canProceed()}
 className={`w-full font-headline-md text-headline-md py-sm px-lg rounded-full ambient-shadow transition-transform duration-200 ${canProceed() ? 'bg-primary text-on-primary active:scale-95' : 'bg-surface-variant text-on-surface-variant opacity-70'}`}
 >
 Hoàn tất
 </button>
 </footer>
 </div>
 );
}
