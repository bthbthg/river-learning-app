import React from 'react';
import { useNavigate } from 'react-router';

export default function CuriosityFishCardScreen() {
 const navigate = useNavigate();

 return (
 <div className="bg-surface text-on-surface min-h-full flex flex-col font-sans selection:bg-primary-container selection:text-on-primary-container pb-28">
 {/* TopAppBar */}
 <header className="bg-surface/80 backdrop-blur-md sticky top-0 w-full z-50 shadow-sm h-16 flex justify-between items-center px-4 max-w-7xl mx-auto left-0 right-0">
 <div
 onClick={() => navigate('/explore')}
 className="flex items-center gap-2 cursor-pointer"
 >
 <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 water_drop
 </span>
 <h1 className="font-bold text-2xl tracking-tighter text-primary">RIVER</h1>
 </div>
 <div className="w-10"></div>
 </header>

 {/* Main Content Canvas */}
 <main className="flex-grow w-full max-w-7xl mx-auto px-4 pt-24 pb-8 flex items-center justify-center">
 <div className="max-w-md w-full mx-auto">
 {/* Curiosity Card */}
 <article className="bg-surface-container-lowest rounded-3xl shadow-[0_8px_30px_rgba(152,144,232,0.06)] border border-surface-variant overflow-hidden group hover:shadow-[0_12px_40px_rgba(152,144,232,0.12)] transition-shadow duration-300">
 {/* Abstract Visual Area */}
 <div className="w-full h-56 relative overflow-hidden bg-primary-container/20">
 <img
 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
 alt="Underwater Fish Vision"
 src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcPari8O5Tb3AiAqKrqs9a7APL9se4DyVh1lLjBKN8xrpe_uOEznK6rwisd1VOHXlMtKW4zBlvUrBa5c0AFUJMx360lfAiddRRPFjdHmu1cxRqfIvnb3USYeFDmUDaeaaSuklq19Dm9DDHI6tp8se5FiG1myOjf5nJcbnBWpggenN_5NHjSlrXfVcyFOTAoI6sEYa6XKxVUt-StU6ViG0hdbDujrljs9biHpI2XB5IR9OBe8XIPHAMSg"
 />
 <div className="absolute top-4 left-4">
 <span className="inline-flex items-center gap-1.5 bg-surface-container-lowest/95 backdrop-blur-sm px-3.5 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
 <span className="material-symbols-outlined text-sm">tips_and_updates</span>
 BẠN CÓ BIẾT?
 </span>
 </div>
 </div>

 {/* Content Area */}
 <div className="p-6 flex flex-col gap-4">
 <h2 className="text-xl font-bold text-on-surface leading-tight">
 Vì sao cá có thể nhìn tốt dưới nước?
 </h2>
 <div className="flex items-center gap-2 text-on-surface-variant text-sm">
 <span className="material-symbols-outlined text-base">schedule</span>
 <span>2 phút đọc</span>
 </div>
 <div className="pt-2 border-t border-surface-variant/50">
 <button
 onClick={() => navigate('/explore/curiosity-detail')}
 className="w-full bg-primary text-on-primary rounded-2xl py-3.5 px-6 font-bold text-sm hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-sm shadow-primary/20"
 >
 Tìm hiểu
 <span className="material-symbols-outlined text-base">arrow_forward</span>
 </button>
 </div>
 </div>
 </article>
 </div>
 </main>
 </div>
 );
}
