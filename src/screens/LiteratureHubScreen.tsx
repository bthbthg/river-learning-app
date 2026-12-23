import { TopAppBar } from '../components/SharedUI';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { lyriaMusicService } from '../services/LyriaMusicService';

export default function LiteratureHubScreen() {
 const navigate = useNavigate();

 useEffect(() => {
 lyriaMusicService.onRouteContext('Discovery');
 }, []);

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col relative overflow-x-hidden font-body-md antialiased pb-28">
 {/* Ambient Background Shapes */}
 <div className="fixed top-[-10%] right-[-5%] w-96 h-96 bg-primary-container/20 blur-3xl rounded-full pointer-events-none"></div>
 <div className="fixed bottom-[-10%] left-[-5%] w-80 h-80 bg-secondary-container/30 blur-3xl rounded-full pointer-events-none"></div>

 {/* Top App Bar */}
 <TopAppBar title="RIVER" />

 {/* Main Content */}
 <main className="flex-grow pt-4 pb-12 px-4 max-w-7xl mx-auto w-full relative z-10">
 {/* Hero Section */}
 <section className="mb-xl text-center">
 <h1 className="font-display-lg text-display-lg-mobile text-primary mb-sm">
 Ngữ văn
 </h1>
 <p className="font-headline-md text-headline-md text-tertiary">
 Khám phá một tác phẩm theo cách khác.
 </p>
 </section>

 {/* Bento Grid Options */}
 <section className="grid grid-cols-1 gap-gutter">
 {/* Option 1: Nhân vật */}
 <div
 onClick={() => navigate('/literature/character')}
 className="glass-card rounded-xl p-lg flex flex-col justify-between aspect-square hover:-translate-y-2 transition-transform duration-300 shadow-[0_4px_12px_rgba(152,144,232,0.08)] group relative overflow-hidden cursor-pointer"
 >
 <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 organic-shape-1 translate-x-1/4 -translate-y-1/4 group-hover:scale-110 transition-transform"></div>
 <div className="z-10">
 <span className="material-symbols-outlined text-4xl text-primary mb-md" style={{ fontVariationSettings:"'FILL' 1" }}>
 face
 </span>
 <h2 className="font-headline-lg text-headline-lg-mobile text-on-surface mb-2">
 Nhân vật
 </h2>
 <p className="font-body-md text-body-md text-on-surface-variant">
 Phân tích tâm lý và hành động.
 </p>
 </div>
 <div className="z-10 self-end mt-4">
 <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
 arrow_forward
 </span>
 </div>
 </div>

 {/* Option 2: Tác giả */}
 <div
 onClick={() => navigate('/literature/author')}
 className="glass-card rounded-xl p-lg flex flex-col justify-between aspect-square hover:-translate-y-2 transition-transform duration-300 shadow-[0_4px_12px_rgba(152,144,232,0.08)] group relative overflow-hidden cursor-pointer"
 >
 <div className="absolute bottom-0 left-0 w-40 h-40 bg-secondary/10 organic-shape-2 -translate-x-1/4 translate-y-1/4 group-hover:scale-110 transition-transform"></div>
 <div className="z-10">
 <span className="material-symbols-outlined text-4xl text-secondary mb-md">
 edit
 </span>
 <h2 className="font-headline-lg text-headline-lg-mobile text-on-surface mb-2">
 Tác giả
 </h2>
 <p className="font-body-md text-body-md text-on-surface-variant">
 Bối cảnh lịch sử và phong cách.
 </p>
 </div>
 <div className="z-10 self-end mt-4">
 <span className="material-symbols-outlined text-secondary group-hover:translate-x-1 transition-transform">
 arrow_forward
 </span>
 </div>
 </div>

 {/* Option 3: Người kể chuyện */}
 <div
 onClick={() => navigate('/literature/narrator')}
 className="glass-card rounded-xl p-lg flex flex-col justify-between aspect-square hover:-translate-y-2 transition-transform duration-300 shadow-[0_4px_12px_rgba(152,144,232,0.08)] group relative overflow-hidden cursor-pointer"
 >
 <div className="absolute top-1/2 right-1/2 w-48 h-48 bg-tertiary/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl group-hover:opacity-80 transition-opacity"></div>
 <div className="z-10">
 <span className="material-symbols-outlined text-4xl text-tertiary mb-md">
 record_voice_over
 </span>
 <h2 className="font-headline-lg text-headline-lg-mobile text-on-surface mb-2">
 Người kể chuyện
 </h2>
 <p className="font-body-md text-body-md text-on-surface-variant">
 Góc nhìn và giọng điệu trần thuật.
 </p>
 </div>
 <div className="z-10 self-end mt-4">
 <span className="material-symbols-outlined text-tertiary group-hover:translate-x-1 transition-transform">
 arrow_forward
 </span>
 </div>
 </div>

 {/* Option 4: Giải thích trực tiếp */}
 <div
 onClick={() => navigate('/literature/literal-explanation')}
 className="glass-card rounded-xl p-lg flex flex-col justify-between aspect-square hover:-translate-y-2 transition-transform duration-300 shadow-[0_4px_12px_rgba(152,144,232,0.08)] group relative overflow-hidden cursor-pointer bg-surface-container-low"
 >
 <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full"></div>
 <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-primary/5 rounded-full"></div>
 <div className="z-10">
 <span className="material-symbols-outlined text-4xl text-primary mb-md" style={{ fontVariationSettings:"'FILL' 1" }}>
 menu_book
 </span>
 <h2 className="font-headline-lg text-headline-lg-mobile text-on-surface mb-2">
 Giải thích trực tiếp
 </h2>
 <p className="font-body-md text-body-md text-on-surface-variant">
 Đọc hiểu văn bản chi tiết.
 </p>
 </div>
 <div className="z-10 self-end mt-4">
 <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
 arrow_forward
 </span>
 </div>
 </div>
 </section>
 </main>
 </div>
 );
}
