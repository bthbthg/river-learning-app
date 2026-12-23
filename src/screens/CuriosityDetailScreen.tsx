import React from 'react';
import { useNavigate } from 'react-router';

export default function CuriosityDetailScreen() {
 const navigate = useNavigate();

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col font-sans antialiased selection:bg-primary-container selection:text-on-primary-container pb-28">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm h-16 flex justify-between items-center px-4 max-w-7xl mx-auto left-0 right-0">
 <div
 onClick={() => navigate('/explore')}
 className="flex items-center gap-2 cursor-pointer"
 >
 <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 water_drop
 </span>
 <span className="font-bold text-2xl tracking-tighter text-primary">RIVER</span>
 </div>
 <div className="w-10"></div>
 </header>

 {/* Main Content Canvas */}
 <main className="flex-grow w-full max-w-4xl mx-auto px-4 pt-24 space-y-6">
 {/* Back Action */}
 <button
 onClick={() => navigate('/explore')}
 className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-primary transition-colors"
 >
 <span className="material-symbols-outlined text-lg">arrow_back</span>
 Trở về Explore
 </button>

 {/* Header Image & Subject */}
 <div className="w-full h-64 rounded-3xl overflow-hidden relative shadow-[0_8px_24px_rgba(152,144,232,0.12)]">
 <img
 src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuN1Oea62Re1OFJWFtnXjyOIYcj4EdovfFkmuegVEKOtzzhh4N8mbSoUk0QM-MaDmUVpid7AG4MbrMHQzP25GhErRwjShYXGM5zcMPKQHWMoWdSQ8tT8zOPIlnio4CHZxj0Nv8ZYZ3RL1LKdG6VGw3xFJrmGvY33DE0-8BNJpRQhPNq8zvkHVkNN_igRIM45YyJ_Joo8v3V_RCxiRUgl6OOMgij2abPu2RSzViTTm19KvgjP0dp09wtA"
 alt="Blue Sky Curiosity"
 className="w-full h-full object-cover"
 />
 <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-surface-container-low/95 via-surface-container-low/60 to-transparent">
 <span className="inline-flex items-center gap-1.5 bg-secondary-container text-on-secondary-container text-xs font-bold px-3.5 py-1 rounded-full mb-2 backdrop-blur-sm shadow-sm">
 <span className="material-symbols-outlined text-[16px]">science</span>
 Khoa học tự nhiên
 </span>
 <h1 className="text-2xl font-bold text-on-surface">
 Tại sao bầu trời lại có màu xanh?
 </h1>
 </div>
 </div>

 {/* Detail Layout (Bento Grid) */}
 <div className="grid grid-cols-1 gap-6">
 {/* Answer & Explanation (Spans 2 cols) */}
 <div className=" flex flex-col gap-6 bg-surface-container-lowest rounded-3xl p-6 shadow-[0_4px_16px_rgba(152,144,232,0.06)] border border-surface-variant/50">
 <div className="flex items-start gap-4">
 <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
 <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>
 lightbulb
 </span>
 </div>
 <div>
 <h2 className="text-lg font-bold text-primary mb-2">Câu trả lời ngắn</h2>
 <p className="text-sm text-on-surface-variant leading-relaxed">
 Bầu trời có màu xanh là do hiện tượng tán xạ Rayleigh. Ánh sáng mặt trời thực chất bao gồm nhiều màu sắc khác nhau. Khi đi qua bầu khí quyển của Trái Đất, các hạt khí và bụi sẽ làm tán xạ (đổi hướng) ánh sáng.
 </p>
 </div>
 </div>

 <div className="h-px w-full bg-surface-variant"></div>

 <div>
 <h3 className="text-lg font-bold text-on-surface mb-3 flex items-center gap-2">
 <span className="material-symbols-outlined text-tertiary">psychology</span>
 Giải thích chi tiết
 </h3>
 <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
 Ánh sáng màu xanh lam và tím có bước sóng ngắn nhất trong dải quang phổ nhìn thấy được, do đó chúng bị tán xạ mạnh nhất. Vậy tại sao chúng ta lại thấy bầu trời màu xanh lam mà không phải màu tím?
 </p>
 <ul className="flex flex-col gap-3">
 <li className="flex items-start gap-3 text-sm text-on-surface-variant">
 <span className="material-symbols-outlined text-primary mt-0.5 text-lg">check_circle</span>
 Mặt trời phát ra ít ánh sáng màu tím hơn màu xanh lam.
 </li>
 <li className="flex items-start gap-3 text-sm text-on-surface-variant">
 <span className="material-symbols-outlined text-primary mt-0.5 text-lg">check_circle</span>
 Mắt người nhạy cảm với ánh sáng màu xanh lam hơn là ánh sáng màu tím.
 </li>
 </ul>
 </div>
 </div>

 {/* Bridge to Learning */}
 <div className=" bg-surface-container-low rounded-3xl p-6 flex flex-col justify-between shadow-[0_4px_12px_rgba(152,144,232,0.04)] border border-outline-variant/30">
 <div>
 <div className="w-12 h-12 rounded-2xl bg-secondary-fixed flex items-center justify-center mb-4 text-on-secondary-container">
 <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 extension
 </span>
 </div>
 <h3 className="text-lg font-bold text-on-surface mb-2">Muốn thử một câu nhỏ không?</h3>
 <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
 Kiểm tra nhanh xem bạn đã nắm được khái niệm này chưa nhé. Chỉ mất 1 phút thôi!
 </p>
 </div>
 <button
 onClick={() => navigate('/quiz')}
 className="w-full bg-primary text-on-primary font-bold text-sm py-3.5 px-6 rounded-2xl shadow-sm hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2"
 >
 Thử ngay
 <span className="material-symbols-outlined text-lg">arrow_forward</span>
 </button>
 </div>
 </div>
 </main>
 </div>
 );
}
