import React from 'react';
import { useNavigate } from 'react-router';
import { lessonEngine } from '../services/LessonEngine';

export default function JourneyScreen() {
 const navigate = useNavigate();

 const journeySteps = [
 {
 id: 'demo-math',
 title: 'Phần trăm trong đời sống',
 subject: 'Toán',
 duration: '10 phút',
 status: 'ready',
 icon: 'calculate',
 desc: 'Nắm vững mẹo tính nhẩm chiết khấu 10% + 5% trong 3 giây khi đi siêu thị & cafe.'
 },
 {
 id: 'demo-english',
 title: 'Đồ vật quanh bàn học',
 subject: 'Tiếng Anh',
 duration: '8 phút',
 status: 'ready',
 icon: 'language',
 desc: 'Ghi nhớ tự nhiên 3 từ vựng cốt lõi Desk, Lamp, Notebook và mẫu câu There is a...'
 },
 {
 id: 'demo-code',
 title: 'Đèn giao thông & Cấu trúc IF/ELSE',
 subject: 'Lập trình',
 duration: '10 phút',
 status: 'ready',
 icon: 'code',
 desc: 'Khám phá cách máy tính ra quyết định tự động khi camera đếm số lượng xe.'
 },
 {
 id: 'demo-literature',
 title: 'Phân tích tác phẩm Lão Hạc',
 subject: 'Ngữ văn',
 duration: '12 phút',
 status: 'ready',
 icon: 'menu_book',
 desc: 'Bóc tách 2 tầng ý nghĩa: Nỗi đau bán chó Vàng và lòng tự trọng thiêng liêng.'
 }
 ];

 return (
 <div className="bg-background text-on-background font-body-md antialiased min-h-full pb-[100px] pt-[72px]">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-surface-variant/30">
 <div className="flex justify-between items-center px-4 py-3 max-w-7xl mx-auto w-full h-[72px]">
 <button
 onClick={() => navigate('/home')}
 className="text-on-surface-variant hover:opacity-80 p-2"
 >
 <span className="material-symbols-outlined text-[28px]">waves</span>
 </button>
 <h1 className="font-display-lg-mobile font-bold text-primary tracking-tight">
 Lộ trình học của bạn
 </h1>
 <div className="w-10"></div>
 </div>
 </header>

 <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
 <div className="space-y-1">
 <h2 className="font-headline-lg text-on-surface text-xl font-bold">
 Luồng học theo nhịp độ riêng
 </h2>
 <p className="text-sm text-on-surface-variant">
 Mỗi bài học được thiết kế thành các bước nhỏ gọn 3-10 phút, không áp lực và có thể tạm dừng bất cứ lúc nào.
 </p>
 </div>

 {/* Timeline flow */}
 <div className="space-y-4 relative pl-4 border-l-2 border-primary/20 ml-2">
 {journeySteps.map((step, idx) => (
 <div key={step.id} className="relative pl-6">
 {/* Circle Marker */}
 <div className="absolute -left-[25px] top-4 w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-xs shadow-xs">
 {idx + 1}
 </div>

 {/* Card */}
 <div className="bg-surface-container-lowest rounded-3xl p-5 border border-surface-variant/50 shadow-xs space-y-3 hover:border-primary/40 transition-all">
 <div className="flex items-center justify-between">
 <div className="flex items-center gap-2">
 <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold">
 {step.subject}
 </span>
 <span className="text-[11px] text-on-surface-variant flex items-center gap-1 font-medium">
 <span className="material-symbols-outlined text-[14px]">schedule</span>
 <span>{step.duration}</span>
 </span>
 </div>
 <span className="text-[11px] font-bold text-secondary bg-secondary-container/40 px-2.5 py-0.5 rounded-full">
 Sẵn sàng
 </span>
 </div>

 <div className="space-y-1">
 <h3 className="font-bold text-on-surface text-base">{step.title}</h3>
 <p className="text-xs text-on-surface-variant leading-relaxed">{step.desc}</p>
 </div>

 <button
 onClick={() => navigate(`/lesson/${step.id}`)}
 className="w-full py-3 rounded-2xl bg-primary text-on-primary font-bold text-xs hover:bg-primary/90 transition-all flex items-center justify-center gap-1.5 shadow-xs"
 >
 <span>Bắt đầu bài học</span>
 <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
 </button>
 </div>
 </div>
 ))}
 </div>
 </main>
 </div>
 );
}
