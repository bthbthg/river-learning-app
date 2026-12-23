import React, { useState } from 'react';
import { useNavigate } from 'react-router';

export default function LanguageSettingsScreen() {
 const navigate = useNavigate();
 const [selectedLang, setSelectedLang] = useState<'vi' | 'en'>('vi');

 return (
 <div className="min-h-full flex flex-col bg-background text-on-background font-sans antialiased selection:bg-primary-container pb-[80px]">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm">
 <div className="flex justify-between items-center px-container-margin h-16 w-full max-w-[1280px] mx-auto">
 <button 
 onClick={() => navigate('/profile')}
 aria-label="Go back" 
 className="flex items-center justify-center p-2 rounded-full hover:bg-primary-container/20 transition-colors active:scale-95 duration-200"
 >
 <span className="material-symbols-outlined text-on-surface-variant">arrow_back</span>
 </button>
 <div 
 onClick={() => navigate('/home')}
 className="flex flex-col items-center cursor-pointer"
 >
 <span className="font-headline-md text-headline-md font-bold text-primary tracking-tight">RIVER</span>
 </div>
 <div className="w-10"></div>
 </div>
 </header>

 {/* Main Content Area */}
 <main className="flex-grow flex flex-col items-center justify-center px-container-margin max-w-[1280px] mx-auto w-full pt-28 pb-16">
 <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/30 p-lg">
 <h1 className="font-headline-lg text-headline-lg text-on-surface mb-lg text-center font-bold">Ngôn ngữ</h1>
 
 <div className="flex flex-col gap-md">
 {/* Tiếng Việt */}
 <button 
 onClick={() => setSelectedLang('vi')}
 className={`w-full flex items-center justify-between p-md rounded-xl transition-all duration-200 cursor-pointer ${
 selectedLang === 'vi' 
 ? 'bg-primary-container/15 border border-primary-container/40' 
 : 'bg-surface hover:bg-surface-container-low border border-outline-variant/20'
 }`}
 >
 <div className="flex items-center gap-md">
 <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container">
 <span className="material-symbols-outlined">language</span>
 </div>
 <span className="font-body-lg text-body-lg text-on-surface font-medium">Tiếng Việt</span>
 </div>
 {selectedLang === 'vi' ? (
 <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>check_circle</span>
 ) : (
 <span className="material-symbols-outlined text-outline-variant">radio_button_unchecked</span>
 )}
 </button>

 {/* English */}
 <button 
 onClick={() => setSelectedLang('en')}
 className={`w-full flex items-center justify-between p-md rounded-xl transition-all duration-200 cursor-pointer ${
 selectedLang === 'en' 
 ? 'bg-primary-container/15 border border-primary-container/40' 
 : 'bg-surface hover:bg-surface-container-low border border-outline-variant/20'
 }`}
 >
 <div className="flex items-center gap-md">
 <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant">
 <span className="material-symbols-outlined">language</span>
 </div>
 <span className="font-body-lg text-body-lg text-on-surface font-medium">English</span>
 </div>
 {selectedLang === 'en' ? (
 <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>check_circle</span>
 ) : (
 <span className="material-symbols-outlined text-outline-variant">radio_button_unchecked</span>
 )}
 </button>
 </div>
 </div>
 </main>
 </div>
 );
}
