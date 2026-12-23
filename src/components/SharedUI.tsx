import React from 'react';
import { useLocation, useNavigate } from 'react-router';

export function TopAppBar({ title = 'RIVER', showBack = false, onBack }: { title?: string; showBack?: boolean; onBack?: () => void }) {
 const navigate = useNavigate();
 const location = useLocation();

 const navLinks = [
 { path: '/home', label: 'Trang chủ' },
 { path: '/learn', label: 'Học' },
 { path: '/explore', label: 'Khám phá' },
 { path: '/progress', label: 'Tiến bộ' },
 { path: '/profile', label: 'Hồ sơ' },
 ];

 return (
 <header className="sticky top-0 w-full z-50 bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md border-b border-surface-variant/30 transition-all pt-safe-top">
 <div className="flex items-center justify-between px-gutter w-full h-16 mx-auto">
 <div
 onClick={() => (onBack ? onBack() : navigate('/home'))}
 className="flex items-center gap-2 text-primary dark:text-primary-fixed hover:opacity-80 transition-opacity active:scale-95 duration-200 cursor-pointer"
 >
 {showBack ? (
 <span className="material-symbols-outlined text-2xl">arrow_back</span>
 ) : (
 <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 waves
 </span>
 )}
 <span className="font-display-lg-mobile text-display-lg-mobile font-bold tracking-tighter">
 {title}
 </span>
 </div>

 <div className="w-8"></div>
 </div>
 </header>
 );
}

export function BottomNav() {
 const navigate = useNavigate();
 const location = useLocation();

 const navItems = [
 { id: 'home', path: '/home', icon: 'home', label: 'Trang chủ' },
 { id: 'learn', path: '/learn', icon: 'school', label: 'Học' },
 { id: 'add', path: '/materials', icon: 'add_circle', label: 'Thêm' },
 { id: 'progress', path: '/progress', icon: 'leaderboard', label: 'Tiến bộ' },
 { id: 'profile', path: '/profile', icon: 'person', label: 'Hồ sơ' },
 ] as const;

 return (
 <nav className="sticky bottom-0 w-full z-50 flex justify-around items-center px-4 py-2 pb-safe bg-surface/90 dark:bg-surface-container-high/90 backdrop-blur-lg shadow-[0_-4px_12px_rgba(152,144,232,0.08)] rounded-t-xl mt-auto">
 {navItems.map((item) => {
 const isActive = location.pathname.startsWith(item.path);
 return (
 <button
 key={item.id}
 onClick={() => navigate(item.path)}
 className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-90 ${
 isActive
 ? 'bg-primary-container text-on-primary-container rounded-full px-4 py-1'
 : 'text-on-surface-variant hover:bg-secondary-container/50 p-2 rounded-xl'
 }`}
 >
 <span
 className="material-symbols-outlined text-[22px]"
 style={{ fontVariationSettings: isActive ?"'FILL' 1" :"'FILL' 0" }}
 >
 {item.icon}
 </span>
 <span className="font-label-md text-[11px] mt-0.5">{item.label}</span>
 </button>
 );
 })}
 </nav>
 );
}

export function Button({ children, onClick, className = '' }: any) {
 return (
 <button
 onClick={onClick}
 className={`bg-primary text-on-primary font-bold py-3 px-6 rounded-full hover:opacity-90 active:scale-95 transition-all shadow-ambient ${className}`}
 >
 {children}
 </button>
 );
}

