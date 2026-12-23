import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { lyriaMusicService } from '../services/LyriaMusicService';
import { lessonEngine } from '../services/LessonEngine';
import { DeepLesson } from '../types';

export default function ExploreScreen() {
 const navigate = useNavigate();
 const [selectedSubject, setSelectedSubject] = useState('all');

 useEffect(() => {
 lyriaMusicService.onRouteContext('Discovery');
 }, []);

 const subjects = [
 { id: 'all', label: 'Tất cả chủ đề' },
 { id: 'Toán', label: 'Toán học thực tế' },
 { id: 'Tiếng Anh', label: 'Tiếng Anh giao tiếp' },
 { id: 'Ngữ văn', label: 'Ngữ văn & Cảm thụ' },
 { id: 'Lập trình', label: 'Lập trình & Logic' }
 ];

 const allLessons: DeepLesson[] = lessonEngine.getAllLessons();

 const filteredLessons = selectedSubject === 'all'
 ? allLessons
 : allLessons.filter(l => l.subject === selectedSubject);

 const getSubjectTheme = (subject: string) => {
 switch (subject) {
 case 'Toán':
 return {
 icon: 'calculate',
 badgeClass: 'bg-primary/10 text-primary border-primary/20',
 cardBg: 'bg-surface-container-lowest hover:border-primary/40'
 };
 case 'Tiếng Anh':
 return {
 icon: 'language',
 badgeClass: 'bg-secondary/10 text-secondary border-secondary/20',
 cardBg: 'bg-surface-container-lowest hover:border-secondary/40'
 };
 case 'Ngữ văn':
 return {
 icon: 'menu_book',
 badgeClass: 'bg-tertiary-fixed/30 text-tertiary border-tertiary/20',
 cardBg: 'bg-surface-container-lowest hover:border-tertiary/40'
 };
 case 'Lập trình':
 return {
 icon: 'code',
 badgeClass: 'bg-primary-container/30 text-primary border-primary/20',
 cardBg: 'bg-surface-container-lowest hover:border-primary/40'
 };
 default:
 return {
 icon: 'school',
 badgeClass: 'bg-surface-container text-on-surface-variant',
 cardBg: 'bg-surface-container-lowest'
 };
 }
 };

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col font-body-md antialiased pb-28 pt-[72px]">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 bg-background/80 backdrop-blur-xl flex justify-between items-center px-4 py-3 max-w-7xl mx-auto h-[72px] border-b border-surface-variant/30 left-0 right-0">
 <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/home')}>
 <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 water_drop
 </span>
 <h1 className="font-bold text-2xl tracking-tighter text-primary">RIVER</h1>
 </div>
 <button
 onClick={() => navigate('/upload')}
 className="bg-primary text-on-primary rounded-full px-3.5 py-1.5 text-xs font-bold flex items-center gap-1 shadow-sm hover:opacity-90 active:scale-95"
 >
 <span className="material-symbols-outlined text-base">add</span>
 <span>Tài liệu</span>
 </button>
 </header>

 <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6 space-y-6">
 {/* Hero Section: Expressive Hub */}
 <section className="relative rounded-3xl bg-gradient-to-br from-primary-fixed to-secondary-container p-6 overflow-hidden min-h-[190px] flex flex-col justify-end shadow-[0_8px_24px_rgba(152,144,232,0.15)]">
 <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-primary/20 rounded-full blur-3xl mix-blend-multiply"></div>
 <div className="absolute bottom-[-10%] left-[-10%] w-48 h-48 bg-secondary/20 rounded-full blur-2xl mix-blend-overlay"></div>
 <div className="relative z-10">
 <h1 className="text-2xl font-bold text-on-primary-container mb-2">Khám phá</h1>
 <p className="text-sm text-on-primary-container/85 max-w-md leading-relaxed">
 Mở rộng vốn từ và tình huống giao tiếp mỗi ngày theo cách của bạn.
 </p>
 </div>
 </section>

 {/* Interactive Bento Grid Sections */}
 <div className="grid grid-cols-1 gap-4">
 {/* Section 1: Bạn có biết? (Did you know?) */}
 <section
 onClick={() => navigate('/explore/curiosity-detail')}
 className=" bg-surface-container-low rounded-2xl p-6 shadow-[0_4px_12px_rgba(152,144,232,0.04)] border border-primary/5 hover:shadow-[0_8px_24px_rgba(152,144,232,0.08)] transition-all duration-300 relative overflow-hidden group cursor-pointer"
 >
 <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-tertiary-fixed/50 to-transparent rounded-bl-full transition-transform duration-500 group-hover:scale-110"></div>
 <div className="flex items-center gap-2 mb-3 relative z-10">
 <span className="material-symbols-outlined text-tertiary bg-tertiary-fixed p-2 rounded-full text-base" style={{ fontVariationSettings:"'FILL' 1" }}>
 lightbulb
 </span>
 <h2 className="text-lg font-bold text-on-surface">Bạn có biết?</h2>
 </div>
 <p className="text-sm text-on-surface-variant mb-4 relative z-10 leading-relaxed">
 Người Việt Nam thường dùng từ"Dạ" không chỉ để vâng lời mà còn để thể hiện sự lắng nghe trong giao tiếp.
 </p>
 <div className="flex items-center gap-1 text-primary font-bold text-xs relative z-10 group-hover:gap-2 transition-all">
 Đọc thêm <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
 </div>
 </section>

 {/* Section 2: Thử nhanh (Quick try) */}
 <section
 onClick={() => navigate('/quick-challenge')}
 className=" bg-secondary-fixed rounded-2xl p-6 shadow-[0_4px_12px_rgba(152,144,232,0.04)] flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300 cursor-pointer"
 >
 <div>
 <div className="flex items-center gap-2 mb-2">
 <span className="material-symbols-outlined text-on-secondary-container text-xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 timer
 </span>
 <h2 className="text-lg font-bold text-on-secondary-container">Thử nhanh</h2>
 </div>
 <p className="text-xs text-on-secondary-container/85 mb-4">Ôn tập 5 từ vựng mới nhất.</p>
 </div>
 <button className="w-full bg-primary text-on-primary font-bold text-xs py-3 rounded-full hover:bg-on-primary-fixed-variant transition-colors active:scale-95 shadow-sm">
 Bắt đầu ngay
 </button>
 </section>

 {/* Section 3: Đi săn từ mới (Hunt for new words) */}
 <section
 onClick={() => navigate('/transformation/challenge')}
 className=" bg-surface-container rounded-2xl p-6 shadow-[0_4px_12px_rgba(152,144,232,0.04)] group cursor-pointer border border-transparent hover:border-outline-variant/30 transition-colors"
 >
 <div className="flex justify-between items-start mb-3">
 <div className="flex items-center gap-2">
 <span className="material-symbols-outlined text-primary bg-primary-fixed p-2 rounded-full text-base" style={{ fontVariationSettings:"'FILL' 1" }}>
 travel_explore
 </span>
 <h2 className="text-base font-bold text-on-surface">Đi săn từ mới</h2>
 </div>
 <span className="bg-error-container text-on-error-container font-bold text-[11px] px-2 py-0.5 rounded-full">
 +12 từ
 </span>
 </div>
 <p className="text-xs text-on-surface-variant mb-3">
 Khám phá chủ đề: <strong className="text-on-surface">Văn hóa Cà phê</strong>
 </p>
 <div className="flex gap-2">
 <span className="bg-surface text-on-surface-variant px-3 py-1 rounded-full text-xs font-semibold shadow-xs">
 Phin
 </span>
 <span className="bg-surface text-on-surface-variant px-3 py-1 rounded-full text-xs font-semibold shadow-xs">
 Bạc xỉu
 </span>
 <span className="bg-surface text-on-surface-variant px-3 py-1 rounded-full text-xs font-semibold shadow-xs">
 ...
 </span>
 </div>
 </section>

 {/* Section 4: Thử một tình huống (Try a situation) */}
 <section
 onClick={() => navigate('/literature/character')}
 className=" relative overflow-hidden rounded-2xl group cursor-pointer shadow-[0_4px_12px_rgba(152,144,232,0.04)] min-h-[160px]"
 >
 <div className="absolute inset-0 bg-gradient-to-r from-surface-container-high/95 to-surface-container-low/90 z-10 p-6 flex flex-col justify-center">
 <div className="flex items-center gap-2 mb-1.5">
 <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 record_voice_over
 </span>
 <h2 className="text-base font-bold text-on-surface">Thử một tình huống</h2>
 </div>
 <p className="text-sm text-on-surface-variant mb-3 max-w-xs">
 Thực hành giao tiếp & cảm thụ nhân vật với AI.
 </p>
 <div className="w-fit bg-inverse-surface text-inverse-on-surface text-xs font-bold px-4 py-2 rounded-full flex items-center gap-1.5 group-hover:bg-primary transition-colors">
 Đóng vai <span className="material-symbols-outlined text-[16px]">play_arrow</span>
 </div>
 </div>
 <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-tertiary-fixed opacity-30 transform skew-x-[-12deg] translate-x-12 group-hover:translate-x-8 transition-transform duration-500"></div>
 </section>
 </div>

 {/* Featured Special Modules Bar */}
 <div className="grid grid-cols-2 gap-3">
 <div
 onClick={() => navigate('/literature')}
 className="p-3.5 rounded-2xl bg-primary/10 border border-primary/20 hover:border-primary/50 cursor-pointer transition-all flex flex-col justify-between aspect-[4/3]"
 >
 <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 menu_book
 </span>
 <div>
 <p className="font-bold text-xs text-on-surface">Ngữ văn</p>
 <p className="text-[10px] text-on-surface-variant">Khám phá tác phẩm</p>
 </div>
 </div>

 <div
 onClick={() => navigate('/visual-math')}
 className="p-3.5 rounded-2xl bg-secondary-container/40 border border-secondary/20 hover:border-secondary/50 cursor-pointer transition-all flex flex-col justify-between aspect-[4/3]"
 >
 <span className="material-symbols-outlined text-secondary text-2xl">
 calculate
 </span>
 <div>
 <p className="font-bold text-xs text-on-surface">Toán trực quan</p>
 <p className="text-[10px] text-on-surface-variant">Mô hình diện tích</p>
 </div>
 </div>

 <div
 onClick={() => navigate('/deep-focus')}
 className="p-3.5 rounded-2xl bg-tertiary-fixed/30 border border-tertiary/20 hover:border-tertiary/50 cursor-pointer transition-all flex flex-col justify-between aspect-[4/3]"
 >
 <span className="material-symbols-outlined text-tertiary text-2xl">
 psychology
 </span>
 <div>
 <p className="font-bold text-xs text-on-surface">Tập trung sâu</p>
 <p className="text-[10px] text-on-surface-variant">Tự luận không xao nhãng</p>
 </div>
 </div>

 <div
 onClick={() => navigate('/explore/curiosity/fish')}
 className="p-3.5 rounded-2xl bg-surface-container-high border border-surface-variant hover:border-primary/30 cursor-pointer transition-all flex flex-col justify-between aspect-[4/3]"
 >
 <span className="material-symbols-outlined text-on-surface-variant text-2xl">
 tips_and_updates
 </span>
 <div>
 <p className="font-bold text-xs text-on-surface">Bạn có biết?</p>
 <p className="text-[10px] text-on-surface-variant">Cá nhìn dưới nước</p>
 </div>
 </div>
 </div>

 {/* Filter Pills */}
 <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none pt-2">
 {subjects.map(s => (
 <button
 key={s.id}
 onClick={() => setSelectedSubject(s.id)}
 className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
 selectedSubject === s.id
 ? 'bg-primary text-on-primary shadow-xs'
 : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
 }`}
 >
 {s.label}
 </button>
 ))}
 </div>

 {/* Lesson Cards Grid */}
 <div className="grid grid-cols-1 gap-3.5">
 {filteredLessons.map(lesson => {
 const theme = getSubjectTheme(lesson.subject);
 return (
 <div
 key={lesson.lessonId}
 onClick={() => navigate(`/lesson/${lesson.lessonId}`)}
 className={`p-5 rounded-3xl border border-surface-variant/50 cursor-pointer transition-all hover:scale-[1.01] hover:shadow-ambient flex flex-col justify-between gap-4 ${theme.cardBg}`}
 >
 <div className="space-y-2.5">
 <div className="flex items-center justify-between">
 <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${theme.badgeClass}`}>
 {lesson.subject}
 </span>
 <span className="text-[11px] text-on-surface-variant flex items-center gap-1 font-medium">
 <span className="material-symbols-outlined text-[14px]">schedule</span>
 <span>~{lesson.estimatedMinutes} phút</span>
 </span>
 </div>

 <h3 className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
 {lesson.title}
 </h3>

 <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
 {lesson.objective}
 </p>
 </div>

 <div className="flex items-center justify-between pt-2 border-t border-surface-variant/30 text-xs font-bold text-primary">
 <span className="text-on-surface-variant font-medium text-[11px]">
 {lesson.activities.length} hoạt động tương tác
 </span>
 <span className="flex items-center gap-1">
 <span>Học ngay</span>
 <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
 </span>
 </div>
 </div>
 );
 })}
 </div>
 </main>
 </div>
 );
}
