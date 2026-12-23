import React from 'react';
import { useNavigate } from 'react-router';

export default function SkillsListScreen() {
 const navigate = useNavigate();

 const skills = [
 {
 id: 'percentage',
 title: 'Phần trăm',
 status: 'Đã nắm khá vững',
 percent: 72,
 lessonId: 'math-percentages'
 },
 {
 id: 'fraction',
 title: 'Phân số',
 status: 'Đang luyện',
 percent: 48,
 lessonId: 'math-fractions'
 },
 {
 id: 'ratio',
 title: 'Tỷ lệ',
 status: 'Đã nắm khá vững',
 percent: 64,
 lessonId: 'math-ratios'
 },
 {
 id: 'algebra',
 title: 'Đại số',
 status: 'Đang luyện',
 percent: 31,
 lessonId: 'math-algebra'
 }
 ];

 return (
 <div className="bg-surface text-on-surface antialiased min-h-full pb-28 pt-16 font-body-md selection:bg-primary-container selection:text-on-primary-container">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm flex items-center justify-between px-4 h-16 left-0 right-0 max-w-7xl mx-auto">
 <div className="flex items-center gap-3">
 <button
 onClick={() => navigate(-1)}
 aria-label="Quay lại"
 className="text-primary hover:opacity-80 transition-opacity active:scale-95 p-1 rounded-full"
 >
 <span className="material-symbols-outlined text-2xl">arrow_back</span>
 </button>
 <div
 onClick={() => navigate('/home')}
 className="flex items-center gap-2 cursor-pointer"
 >
 <span
 className="material-symbols-outlined text-primary text-2xl"
 style={{ fontVariationSettings:"'FILL' 1" }}
 >
 waves
 </span>
 <span className="font-bold text-2xl tracking-tighter text-primary">RIVER</span>
 </div>
 </div>
 <div className="w-8"></div>
 </header>

 <main className="max-w-2xl mx-auto px-4 py-4 space-y-5">
 <header className="mb-2">
 <h1 className="text-2xl font-bold text-on-surface mb-1">
 Kỹ năng
 </h1>
 <p className="text-sm text-on-surface-variant font-medium">
 Tổng quan về các kỹ năng toán học bạn đang học.
 </p>
 </header>

 <div className="space-y-4">
 {skills.map((skill) => (
 <div
 key={skill.id}
 onClick={() => navigate(`/lesson/${skill.lessonId}`)}
 className="bg-surface-container-lowest rounded-3xl p-5 shadow-[0_4px_16px_rgba(152,144,232,0.04)] border border-surface-variant/60 hover:border-primary/40 hover:shadow-[0_8px_24px_rgba(152,144,232,0.08)] transition-all cursor-pointer group active:scale-99"
 >
 <div className="flex justify-between items-center mb-3">
 <div>
 <h2 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
 {skill.title}
 </h2>
 <p className="text-xs text-on-surface-variant font-medium">
 {skill.status}
 </p>
 </div>
 <span className="font-stat-number text-2xl font-bold text-primary">
 {skill.percent}%
 </span>
 </div>
 <div className="w-full bg-tertiary-fixed h-3 rounded-full overflow-hidden">
 <div
 className="bg-primary h-full rounded-full transition-all duration-1000 ease-out group-hover:opacity-95"
 style={{ width: `${skill.percent}%` }}
 ></div>
 </div>
 </div>
 ))}
 </div>
 </main>
 </div>
 );
}
