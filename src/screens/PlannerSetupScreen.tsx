import React, { useState } from 'react';
import { useNavigate } from 'react-router';

export default function PlannerSetupScreen() {
 const navigate = useNavigate();
 const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['Toán', 'Tiếng Anh']);
 const [timeCommitment, setTimeCommitment] = useState('30-60');
 const [offDays, setOffDays] = useState<string[]>(['T7', 'CN']);

 const subjects = [
 { id: 'Toán', icon: 'functions', color: 'text-primary' },
 { id: 'Ngữ văn', icon: 'menu_book', color: 'text-secondary' },
 { id: 'Tiếng Anh', icon: 'language', color: 'text-tertiary' },
 { id: 'Lập trình', icon: 'code', color: 'text-on-surface-variant' }
 ];

 const times = [
 { id: '15-30', label: '15 - 30 phút / ngày' },
 { id: '30-60', label: '30 - 60 phút / ngày' },
 { id: '60+', label: 'Hơn 1 giờ / ngày' }
 ];

 const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

 const toggleSubject = (id: string) => {
 setSelectedSubjects(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
 };

 const toggleDay = (day: string) => {
 setOffDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]);
 };

 const handleNext = () => {
 navigate('/planner/loading');
 };

 return (
 <div className="bg-background text-on-background min-h-full relative overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
 <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
 <div className="absolute top-[-10%] right-[-10%] w-[60vw] h-[60vw] max-w-[500px] max-h-[500px] rounded-full bg-primary-container/20 blur-[80px]"></div>
 <div className="absolute bottom-[10%] left-[-10%] w-[50vw] h-[50vw] max-w-[400px] max-h-[400px] rounded-full bg-secondary-container/20 blur-[80px]"></div>
 </div>

 <main className="max-w-3xl mx-auto w-full pb-32">
 <header className="flex items-center justify-between px-md py-md sticky top-0 bg-background/60 backdrop-blur-xl z-40">
 <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-highest text-on-surface hover:bg-surface-variant transition-colors group">
 <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
 </button>
 <div className="flex gap-2 items-center">
 <div className="h-1.5 w-6 bg-primary rounded-full"></div>
 <div className="h-1.5 w-6 bg-surface-container-highest rounded-full"></div>
 <div className="h-1.5 w-6 bg-surface-container-highest rounded-full"></div>
 </div>
 <div className="w-10"></div>
 </header>

 <div className="px-md mt-sm animate-fade-in-up">
 <h1 className="font-display-lg-mobile text-display-lg-mobile text-on-background font-bold mb-xl tracking-tight">
 Tuần này bạn muốn học gì?
 </h1>

 <section className="mb-xl">
 <div className="grid grid-cols-2 gap-sm">
 {subjects.map(subj => {
 const checked = selectedSubjects.includes(subj.id);
 return (
 <label key={subj.id} className="cursor-pointer group relative">
 <input type="checkbox" className="peer sr-only" checked={checked} onChange={() => toggleSubject(subj.id)} />
 <div className="p-lg rounded-xl border border-surface-container-highest bg-surface-container-lowest text-on-surface hover:border-outline-variant peer-checked:bg-primary-container/30 peer-checked:border-primary peer-checked:text-on-primary-container transition-all duration-300 flex flex-col items-center justify-center gap-sm h-32 shadow-sm hover:shadow-md peer-checked:shadow-none">
 <div className={`w-12 h-12 rounded-full bg-surface-container flex items-center justify-center peer-checked:bg-primary peer-checked:text-on-primary transition-colors duration-300 ${subj.color}`}>
 <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>{subj.icon}</span>
 </div>
 <span className="font-label-md text-label-md font-semibold text-center">{subj.id}</span>
 </div>
 <div className="absolute top-2 right-2 opacity-0 peer-checked:opacity-100 transition-opacity duration-300 text-primary">
 <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings:"'FILL' 1" }}>check_circle</span>
 </div>
 </label>
 );
 })}
 </div>
 </section>

 <section className="mb-xl">
 <h2 className="font-headline-md-mobile text-headline-md-mobile text-on-background font-semibold mb-md">
 Bạn muốn dành khoảng bao nhiêu thời gian?
 </h2>
 <div className="flex flex-col gap-sm">
 {times.map(t => (
 <label key={t.id} className="cursor-pointer group">
 <input type="radio" name="time_commitment" value={t.id} checked={timeCommitment === t.id} onChange={() => setTimeCommitment(t.id)} className="peer sr-only" />
 <div className="flex items-center p-md rounded-xl border border-surface-container-highest bg-surface-container-lowest text-on-surface hover:bg-surface-container-low peer-checked:border-primary peer-checked:bg-primary-container/10 transition-all duration-200">
 <div className="w-6 h-6 rounded-full border-2 border-outline-variant flex items-center justify-center mr-md peer-checked:border-primary peer-checked:bg-primary group-hover:border-outline transition-colors">
 <div className="w-2 h-2 rounded-full bg-on-primary opacity-0 peer-checked:opacity-100 transition-opacity"></div>
 </div>
 <span className="flex-1 font-body-lg text-body-lg">{t.label}</span>
 <span className="material-symbols-outlined text-on-surface-variant opacity-0 peer-checked:opacity-100 peer-checked:text-primary transition-opacity">schedule</span>
 </div>
 </label>
 ))}
 </div>
 </section>

 <section className="mb-lg">
 <h2 className="font-headline-md-mobile text-headline-md-mobile text-on-background font-semibold mb-xs">
 Ngày nào bạn không muốn học?
 </h2>
 <p className="font-body-md text-body-md text-on-surface-variant mb-md">Chọn những ngày bạn muốn nghỉ ngơi.</p>
 <div className="flex justify-between gap-1">
 {days.map(day => (
 <label key={day} className="cursor-pointer flex-1">
 <input type="checkbox" className="peer sr-only" checked={offDays.includes(day)} onChange={() => toggleDay(day)} />
 <div className="aspect-square rounded-full flex flex-col items-center justify-center border border-surface-container-highest bg-surface-container-lowest text-on-surface hover:bg-surface-container-high peer-checked:bg-secondary-container peer-checked:border-secondary-container peer-checked:text-on-secondary-container transition-all duration-200 shadow-sm peer-checked:shadow-inner">
 <span className="font-label-md text-label-md font-bold">{day}</span>
 </div>
 </label>
 ))}
 </div>
 </section>
 </div>
 </main>

 <div className="fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-xl border-t border-surface-variant shadow-[0_-8px_32px_0_rgba(0,0,0,0.04)] z-50">
 <div className="max-w-3xl mx-auto px-md py-md pb-safe">
 <button onClick={handleNext} className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-primary text-on-primary font-headline-md text-headline-md-mobile font-semibold hover:bg-primary/90 hover:scale-[0.99] active:scale-95 transition-all shadow-md shadow-primary/20 group">
 Tạo luồng học
 <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
 </button>
 </div>
 </div>
 </div>
 );
}
