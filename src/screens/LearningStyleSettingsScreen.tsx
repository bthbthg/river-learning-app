import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { adaptiveLearningService } from '../services/AdaptiveLearningService';

export default function LearningStyleSettingsScreen() {
 const navigate = useNavigate();

 const [density, setDensity] = useState<'low' | 'medium' | 'high'>('medium');
 const [fontSize, setFontSize] = useState<number>(3);
 const [spacing, setSpacing] = useState<'narrow' | 'standard' | 'wide'>('standard');

 const [toggles, setToggles] = useState({
 chunkContent: true,
 readingSupport: false,
 visualMath: true,
 directExplanation: true,
 reduceMotion: false,
 systemAudio: true,
 completionCelebration: true,
 });

 // Load preferences from service on mount
 useEffect(() => {
 const profile = adaptiveLearningService.getProfile();
 setDensity(profile.calmDensity ? 'low' : 'medium');
 setFontSize(profile.fontSize === 'extra-large' ? 5 : profile.fontSize === 'large' ? 3.5 : 2);
 setSpacing(profile.lineHeight === 'relaxed' ? 'wide' : profile.lineHeight === 'spacious' ? 'standard' : 'narrow');
 setToggles({
 chunkContent: profile.attentionSupport === 'strong',
 readingSupport: profile.readingSupport === 'strong',
 visualMath: profile.numericSupport === 'strong',
 directExplanation: profile.languageSupport === 'strong',
 reduceMotion: profile.reducedMotion,
 systemAudio: profile.audioSupport === 'strong',
 completionCelebration: profile.sensorySupport === 'strong',
 });
 }, []);

 const saveProfile = (updatedToggles = toggles, updatedDensity = density, updatedFontSize = fontSize, updatedSpacing = spacing) => {
 adaptiveLearningService.updateProfile({
 calmDensity: updatedDensity === 'low',
 fontSize: updatedFontSize >= 5 ? 'extra-large' : updatedFontSize >= 3 ? 'large' : 'standard',
 lineHeight: updatedSpacing === 'wide' ? 'relaxed' : updatedSpacing === 'standard' ? 'spacious' : 'standard',
 attentionSupport: updatedToggles.chunkContent ? 'strong' : 'off',
 readingSupport: updatedToggles.readingSupport ? 'strong' : 'off',
 numericSupport: updatedToggles.visualMath ? 'strong' : 'off',
 languageSupport: updatedToggles.directExplanation ? 'strong' : 'off',
 reducedMotion: updatedToggles.reduceMotion,
 audioSupport: updatedToggles.systemAudio ? 'strong' : 'off',
 sensorySupport: updatedToggles.completionCelebration ? 'strong' : 'off',
 fontFamily: updatedToggles.readingSupport ? 'dyslexic' : 'default'
 });
 };

 const handleDensityChange = (val: 'low' | 'medium' | 'high') => {
 setDensity(val);
 saveProfile(toggles, val, fontSize, spacing);
 };

 const handleFontSizeChange = (val: number) => {
 setFontSize(val);
 saveProfile(toggles, density, val, spacing);
 };

 const handleSpacingChange = (val: 'narrow' | 'standard' | 'wide') => {
 setSpacing(val);
 saveProfile(toggles, density, fontSize, val);
 };

 const toggleOption = (key: keyof typeof toggles) => {
 const nextToggles = { ...toggles, [key]: !toggles[key] };
 setToggles(nextToggles);
 saveProfile(nextToggles, density, fontSize, spacing);
 };

 return (
 <div className="min-h-full bg-background text-on-background font-sans antialiased selection:bg-primary-container pb-[100px] pt-20">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm transition-all duration-300">
 <div className="flex justify-between items-center px-container-margin h-16 w-full max-w-[1280px] mx-auto">
 <div className="flex items-center gap-4">
 <button 
 onClick={() => navigate('/profile')}
 className="p-2 hover:bg-primary-container/20 transition-colors rounded-full active:scale-95 duration-200"
 >
 <span className="material-symbols-outlined text-primary">arrow_back</span>
 </button>
 <div 
 onClick={() => navigate('/home')}
 className="cursor-pointer"
 >
 <h1 className="font-headline-md text-headline-md font-bold text-primary tracking-tight">RIVER</h1>
 </div>
 </div>
 <div>
 <button 
 onClick={() => navigate('/profile')}
 className="p-2 hover:bg-primary-container/20 transition-colors rounded-full active:scale-95 duration-200"
 >
 <span className="material-symbols-outlined text-primary">settings</span>
 </button>
 </div>
 </div>
 </header>

 <main className="max-w-[800px] mx-auto px-gutter mt-6">
 <div className="mb-xl text-center">
 <h2 className="font-display-lg-mobile text-display-lg-mobile text-on-surface mb-sm font-bold">
 Cách bạn học
 </h2>
 <p className="font-body-lg text-body-lg text-on-surface-variant">
 Tùy chỉnh trải nghiệm học tập để phù hợp nhất với phong cách của bạn.
 </p>
 </div>

 <div className="grid grid-cols-1 gap-xl">
 {/* Section: Display (Hiển thị) */}
 <section className="bg-surface-container-lowest rounded-2xl p-lg shadow-[0_4px_24px_rgba(152,144,232,0.04)] border border-surface-variant">
 <div className="flex items-center gap-sm mb-lg">
 <div className="p-2 bg-surface-container rounded-full text-primary">
 <span className="material-symbols-outlined">visibility</span>
 </div>
 <h3 className="font-headline-md text-headline-md text-on-surface font-bold">Hiển thị</h3>
 </div>

 <div className="space-y-lg">
 {/* Mật độ hiển thị */}
 <div className="flex flex-col justify-between gap-md border-b border-surface-variant pb-md">
 <div>
 <h4 className="font-label-md text-label-md text-on-surface font-semibold">Mật độ hiển thị</h4>
 <p className="font-body-md text-body-md text-on-surface-variant">Mức độ thông tin trên một màn hình.</p>
 </div>
 <div className="flex bg-surface-container-high rounded-full p-1 w-fit">
 <button 
 onClick={() => handleDensityChange('low')}
 className={`px-4 py-2 rounded-full font-label-md text-label-md transition-all ${
 density === 'low' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-highest'
 }`}
 >
 Thấp
 </button>
 <button 
 onClick={() => handleDensityChange('medium')}
 className={`px-4 py-2 rounded-full font-label-md text-label-md transition-all ${
 density === 'medium' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-highest'
 }`}
 >
 Vừa
 </button>
 <button 
 onClick={() => handleDensityChange('high')}
 className={`px-4 py-2 rounded-full font-label-md text-label-md transition-all ${
 density === 'high' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-highest'
 }`}
 >
 Cao
 </button>
 </div>
 </div>

 {/* Cỡ chữ */}
 <div className="flex flex-col justify-between gap-md border-b border-surface-variant pb-md">
 <div>
 <h4 className="font-label-md text-label-md text-on-surface font-semibold">Cỡ chữ</h4>
 <p className="font-body-md text-body-md text-on-surface-variant">Điều chỉnh kích thước văn bản.</p>
 </div>
 <div className="flex items-center gap-4 w-full">
 <span className="material-symbols-outlined text-on-surface-variant text-sm">text_fields</span>
 <input 
 type="range" 
 min="1" 
 max="5" 
 value={fontSize} 
 onChange={(e) => handleFontSizeChange(Number(e.target.value))}
 className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary" 
 />
 <span className="material-symbols-outlined text-on-surface-variant text-2xl">text_fields</span>
 </div>
 </div>

 {/* Khoảng cách */}
 <div className="flex flex-col justify-between gap-md">
 <div>
 <h4 className="font-label-md text-label-md text-on-surface font-semibold">Khoảng cách</h4>
 <p className="font-body-md text-body-md text-on-surface-variant">Không gian giữa các dòng và đoạn văn.</p>
 </div>
 <div className="flex bg-surface-container-high rounded-full p-1 w-fit">
 <button 
 onClick={() => handleSpacingChange('narrow')}
 className={`px-4 py-2 rounded-full font-label-md text-label-md transition-all ${
 spacing === 'narrow' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-highest'
 }`}
 >
 Hẹp
 </button>
 <button 
 onClick={() => handleSpacingChange('standard')}
 className={`px-4 py-2 rounded-full font-label-md text-label-md transition-all ${
 spacing === 'standard' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-highest'
 }`}
 >
 Chuẩn
 </button>
 <button 
 onClick={() => handleSpacingChange('wide')}
 className={`px-4 py-2 rounded-full font-label-md text-label-md transition-all ${
 spacing === 'wide' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-highest'
 }`}
 >
 Rộng
 </button>
 </div>
 </div>
 </div>
 </section>

 {/* Section: Learning Support (Hỗ trợ học tập) */}
 <section className="bg-surface-container-lowest rounded-2xl p-lg shadow-[0_4px_24px_rgba(152,144,232,0.04)] border border-surface-variant">
 <div className="flex items-center gap-sm mb-lg">
 <div className="p-2 bg-surface-container rounded-full text-primary">
 <span className="material-symbols-outlined">menu_book</span>
 </div>
 <h3 className="font-headline-md text-headline-md text-on-surface font-bold">Hỗ trợ học tập</h3>
 </div>

 <div className="space-y-lg">
 {/* Chia nhỏ nội dung */}
 <div 
 onClick={() => toggleOption('chunkContent')}
 className="flex items-center justify-between gap-md border-b border-surface-variant pb-md cursor-pointer"
 >
 <div>
 <h4 className="font-label-md text-label-md text-on-surface font-semibold">Chia nhỏ nội dung</h4>
 <p className="font-body-md text-body-md text-on-surface-variant">Hiển thị bài học thành các phần nhỏ hơn.</p>
 </div>
 <div className="relative inline-block w-12 align-middle select-none">
 <div className={`w-12 h-6 rounded-full transition-colors duration-200 ${toggles.chunkContent ? 'bg-primary-container' : 'bg-surface-variant'}`}></div>
 <div className={`absolute top-0 w-6 h-6 rounded-full bg-white border-4 transition-transform duration-200 flex items-center justify-center ${toggles.chunkContent ? 'right-0 border-primary-container' : 'left-0 border-outline-variant'}`}>
 {toggles.chunkContent && <span className="material-symbols-outlined text-[12px] text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>check</span>}
 </div>
 </div>
 </div>

 {/* Hỗ trợ đọc */}
 <div 
 onClick={() => toggleOption('readingSupport')}
 className="flex items-center justify-between gap-md border-b border-surface-variant pb-md cursor-pointer"
 >
 <div>
 <h4 className="font-label-md text-label-md text-on-surface font-semibold">Hỗ trợ đọc</h4>
 <p className="font-body-md text-body-md text-on-surface-variant">Sử dụng font chữ dễ đọc và làm nổi bật từ khóa.</p>
 </div>
 <div className="relative inline-block w-12 align-middle select-none">
 <div className={`w-12 h-6 rounded-full transition-colors duration-200 ${toggles.readingSupport ? 'bg-primary-container' : 'bg-surface-variant'}`}></div>
 <div className={`absolute top-0 w-6 h-6 rounded-full bg-white border-4 transition-transform duration-200 flex items-center justify-center ${toggles.readingSupport ? 'right-0 border-primary-container' : 'left-0 border-outline-variant'}`}>
 {toggles.readingSupport && <span className="material-symbols-outlined text-[12px] text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>check</span>}
 </div>
 </div>
 </div>

 {/* Toán trực quan */}
 <div 
 onClick={() => toggleOption('visualMath')}
 className="flex items-center justify-between gap-md border-b border-surface-variant pb-md cursor-pointer"
 >
 <div>
 <h4 className="font-label-md text-label-md text-on-surface font-semibold">Toán trực quan</h4>
 <p className="font-body-md text-body-md text-on-surface-variant">Hiển thị các công thức toán học dưới dạng biểu đồ.</p>
 </div>
 <div className="relative inline-block w-12 align-middle select-none">
 <div className={`w-12 h-6 rounded-full transition-colors duration-200 ${toggles.visualMath ? 'bg-primary-container' : 'bg-surface-variant'}`}></div>
 <div className={`absolute top-0 w-6 h-6 rounded-full bg-white border-4 transition-transform duration-200 flex items-center justify-center ${toggles.visualMath ? 'right-0 border-primary-container' : 'left-0 border-outline-variant'}`}>
 {toggles.visualMath && <span className="material-symbols-outlined text-[12px] text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>check</span>}
 </div>
 </div>
 </div>

 {/* Giải thích trực tiếp */}
 <div 
 onClick={() => toggleOption('directExplanation')}
 className="flex items-center justify-between gap-md cursor-pointer"
 >
 <div>
 <h4 className="font-label-md text-label-md text-on-surface font-semibold">Giải thích trực tiếp</h4>
 <p className="font-body-md text-body-md text-on-surface-variant">Chạm vào từ khóa để xem định nghĩa ngay lập tức.</p>
 </div>
 <div className="relative inline-block w-12 align-middle select-none">
 <div className={`w-12 h-6 rounded-full transition-colors duration-200 ${toggles.directExplanation ? 'bg-primary-container' : 'bg-surface-variant'}`}></div>
 <div className={`absolute top-0 w-6 h-6 rounded-full bg-white border-4 transition-transform duration-200 flex items-center justify-center ${toggles.directExplanation ? 'right-0 border-primary-container' : 'left-0 border-outline-variant'}`}>
 {toggles.directExplanation && <span className="material-symbols-outlined text-[12px] text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>check</span>}
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Section: General (Chung) */}
 <section className="bg-surface-container-lowest rounded-2xl p-lg shadow-[0_4px_24px_rgba(152,144,232,0.04)] border border-surface-variant mb-xl">
 <div className="flex items-center gap-sm mb-lg">
 <div className="p-2 bg-surface-container rounded-full text-primary">
 <span className="material-symbols-outlined">tune</span>
 </div>
 <h3 className="font-headline-md text-headline-md text-on-surface font-bold">Chung</h3>
 </div>

 <div className="space-y-lg">
 {/* Giảm chuyển động */}
 <div 
 onClick={() => toggleOption('reduceMotion')}
 className="flex items-center justify-between gap-md border-b border-surface-variant pb-md cursor-pointer"
 >
 <div>
 <h4 className="font-label-md text-label-md text-on-surface font-semibold">Giảm chuyển động</h4>
 <p className="font-body-md text-body-md text-on-surface-variant">Tắt các hiệu ứng chuyển động và hoạt ảnh không cần thiết.</p>
 </div>
 <div className="relative inline-block w-12 align-middle select-none">
 <div className={`w-12 h-6 rounded-full transition-colors duration-200 ${toggles.reduceMotion ? 'bg-primary-container' : 'bg-surface-variant'}`}></div>
 <div className={`absolute top-0 w-6 h-6 rounded-full bg-white border-4 transition-transform duration-200 flex items-center justify-center ${toggles.reduceMotion ? 'right-0 border-primary-container' : 'left-0 border-outline-variant'}`}>
 {toggles.reduceMotion && <span className="material-symbols-outlined text-[12px] text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>check</span>}
 </div>
 </div>
 </div>

 {/* Âm thanh hệ thống */}
 <div 
 onClick={() => toggleOption('systemAudio')}
 className="flex items-center justify-between gap-md border-b border-surface-variant pb-md cursor-pointer"
 >
 <div>
 <h4 className="font-label-md text-label-md text-on-surface font-semibold">Âm thanh hệ thống</h4>
 <p className="font-body-md text-body-md text-on-surface-variant">Bật âm thanh phản hồi khi tương tác.</p>
 </div>
 <div className="relative inline-block w-12 align-middle select-none">
 <div className={`w-12 h-6 rounded-full transition-colors duration-200 ${toggles.systemAudio ? 'bg-primary-container' : 'bg-surface-variant'}`}></div>
 <div className={`absolute top-0 w-6 h-6 rounded-full bg-white border-4 transition-transform duration-200 flex items-center justify-center ${toggles.systemAudio ? 'right-0 border-primary-container' : 'left-0 border-outline-variant'}`}>
 {toggles.systemAudio && <span className="material-symbols-outlined text-[12px] text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>check</span>}
 </div>
 </div>
 </div>

 {/* Hiệu ứng hoàn thành */}
 <div 
 onClick={() => toggleOption('completionCelebration')}
 className="flex items-center justify-between gap-md cursor-pointer"
 >
 <div>
 <h4 className="font-label-md text-label-md text-on-surface font-semibold">Hiệu ứng hoàn thành</h4>
 <p className="font-body-md text-body-md text-on-surface-variant">Hiển thị chúc mừng khi hoàn thành một bài học.</p>
 </div>
 <div className="relative inline-block w-12 align-middle select-none">
 <div className={`w-12 h-6 rounded-full transition-colors duration-200 ${toggles.completionCelebration ? 'bg-primary-container' : 'bg-surface-variant'}`}></div>
 <div className={`absolute top-0 w-6 h-6 rounded-full bg-white border-4 transition-transform duration-200 flex items-center justify-center ${toggles.completionCelebration ? 'right-0 border-primary-container' : 'left-0 border-outline-variant'}`}>
 {toggles.completionCelebration && <span className="material-symbols-outlined text-[12px] text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>check</span>}
 </div>
 </div>
 </div>
 </div>
 </section>
 </div>
 </main>
 </div>
 );
}
