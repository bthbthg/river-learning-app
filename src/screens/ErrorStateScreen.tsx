import React from 'react';
import { useNavigate } from 'react-router';

export default function ErrorStateScreen() {
 const navigate = useNavigate();

 return (
 <div className="min-h-full flex flex-col items-center justify-center bg-surface relative overflow-hidden text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm flex justify-between items-center px-container-margin h-16 max-w-[1280px] mx-auto left-0 right-0">
 <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/home')}>
 <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 <span className="font-headline-md text-headline-md font-bold text-primary tracking-tight">RIVER</span>
 </div>
 <div>
 <button 
 onClick={() => navigate(-1)}
 aria-label="Đóng" 
 className="p-2 rounded-full hover:bg-primary-container/20 transition-colors active:scale-95 duration-200 group"
 >
 <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">close</span>
 </button>
 </div>
 </header>

 {/* Main Content Canvas */}
 <main className="flex-1 w-full max-w-[1280px] mx-auto px-container-margin flex flex-col items-center justify-center relative z-10 pt-16 pb-12">
 {/* Abstract Visual Representation */}
 <div aria-hidden="true" className="w-full max-w-xs aspect-square relative flex items-center justify-center mb-6 opacity-90">
 <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
 <path 
 d="M45.7,-76.3C58.8,-69.1,68.8,-55.5,75.7,-41.2C82.7,-26.8,86.6,-11.7,85.2,3.1C83.9,17.9,77.3,32.3,67.8,44.1C58.3,55.9,45.9,65.1,31.7,71.2C17.5,77.3,1.4,80.3,-14.2,78.5C-29.8,76.6,-44.9,69.9,-57.4,59.3C-69.9,48.8,-79.8,34.5,-84.9,18.7C-90.1,2.9,-90.5,-14.4,-84.3,-30.1C-78.1,-45.8,-65.3,-60,-50.3,-66.8C-35.3,-73.6,-18.1,-73.1,-1.3,-71.3C15.5,-69.4,32.6,-83.4,45.7,-76.3Z" 
 fill="#f0ecfb" 
 transform="translate(100 100) scale(0.9)"
 />
 <path 
 d="M37.3,-58.5C49.9,-51.7,63.1,-45,71.3,-33.9C79.5,-22.8,82.8,-7.3,79.5,7.1C76.2,21.5,66.4,34.8,55,44.7C43.5,54.6,30.3,61.1,16.5,65.2C2.7,69.3,-11.7,71,-25.1,67.6C-38.5,64.2,-50.9,55.7,-59.8,44.2C-68.7,32.7,-74.1,18.2,-74.4,3.5C-74.7,-11.1,-69.9,-25.9,-61.2,-37.9C-52.5,-49.9,-39.9,-59,-26.8,-62.7C-13.6,-66.4,-0.1,-64.7,13.6,-61.6C27.3,-58.5,41,-54.1,37.3,-58.5Z" 
 fill="#e4dfff" 
 transform="translate(100 100) scale(0.7) rotate(45)"
 />
 </svg>
 <div className="relative z-10 flex flex-col items-center">
 <span className="material-symbols-outlined text-[64px] text-primary opacity-90 drop-shadow-sm" style={{ fontVariationSettings:"'FILL' 0, 'wght' 200" }}>
 water_drop
 </span>
 <div className="h-2 w-16 bg-primary/20 rounded-full mt-4 blur-sm"></div>
 </div>
 </div>

 {/* Typography */}
 <div className="text-center max-w-lg mb-10">
 <h1 className="font-display-lg-mobile text-display-lg-mobile text-on-surface mb-4">
 Có vẻ RIVER vừa gặp một chút trục trặc.
 </h1>
 <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mx-auto">
 Dòng chảy thông tin đang bị gián đoạn. Chúng tôi đang nỗ lực khôi phục kết nối.
 </p>
 </div>

 {/* Action Area */}
 <div className="flex flex-col gap-4 w-full max-w-xs">
 <button 
 onClick={() => window.location.reload()}
 className="bg-primary text-on-primary font-label-md text-label-md px-8 py-4 rounded-full shadow-[0_4px_12px_rgba(91,83,167,0.15)] hover:shadow-[0_6px_16px_rgba(91,83,167,0.2)] hover:bg-primary/90 transition-all active:scale-95 duration-200 flex items-center justify-center gap-2"
 >
 <span className="material-symbols-outlined text-[20px]">refresh</span>
 Thử lại
 </button>
 <button 
 onClick={() => navigate(-1)}
 className="bg-secondary-container/50 text-primary font-label-md text-label-md px-8 py-4 rounded-full hover:bg-secondary-container transition-colors active:scale-95 duration-200 flex items-center justify-center cursor-pointer"
 >
 Quay lại
 </button>
 </div>
 </main>
 </div>
 );
}
