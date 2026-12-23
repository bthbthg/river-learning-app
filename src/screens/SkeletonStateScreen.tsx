import React from 'react';
import { useNavigate } from 'react-router';

export default function SkeletonStateScreen() {
 const navigate = useNavigate();

 return (
 <div className="bg-background text-on-background min-h-full font-body-md antialiased overflow-x-hidden selection:bg-primary-container pb-[80px]">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm transition-all duration-300">
 <div className="flex justify-between items-center px-container-margin h-16 w-full max-w-[1280px] mx-auto">
 <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/home')}>
 <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 <span className="font-headline-md text-headline-md font-bold text-primary tracking-tight">RIVER</span>
 </div>
 <div className="h-9 w-9 bg-surface-variant rounded-full animate-pulse"></div>
 </div>
 </header>

 <main className="w-full max-w-[1280px] mx-auto px-container-margin py-xl pt-24 pb-32">
 {/* Header Skeleton */}
 <header className="mb-xl flex flex-col gap-gutter">
 <div className="flex-1 w-full">
 <div className="h-8 bg-surface-variant rounded-lg w-1/3 mb-sm animate-pulse"></div>
 <div className="h-4 bg-surface-variant rounded-lg w-1/2 animate-pulse"></div>
 </div>
 <div className="w-full flex gap-sm">
 <div className="h-10 w-24 bg-surface-variant rounded-full animate-pulse"></div>
 <div className="h-10 w-10 bg-surface-variant rounded-full animate-pulse"></div>
 </div>
 </header>

 {/* Main Content Area */}
 <div className="grid grid-cols-1 gap-xl">
 {/* Primary Content Column */}
 <div className=" flex flex-col gap-xl">
 {/* Hero/Featured Card Skeleton */}
 <div className="bg-surface-container-low rounded-xl p-lg shadow-sm w-full h-[300px] flex flex-col justify-between border border-surface-variant/30">
 <div className="w-full flex justify-between items-start">
 <div className="h-12 w-12 bg-surface-variant rounded-lg animate-pulse"></div>
 <div className="h-8 w-20 bg-surface-variant rounded-full animate-pulse"></div>
 </div>
 <div className="w-full mt-auto">
 <div className="h-6 bg-surface-variant rounded-lg w-3/4 mb-sm animate-pulse"></div>
 <div className="h-4 bg-surface-variant rounded-lg w-1/2 mb-lg animate-pulse"></div>
 <div className="w-full bg-surface-variant rounded-full h-2 animate-pulse">
 <div className="bg-outline-variant h-2 rounded-full w-1/3"></div>
 </div>
 </div>
 </div>

 {/* Content Grid Skeleton (Bento style) */}
 <div className="grid grid-cols-1 gap-gutter">
 {/* Card 1 */}
 <div className="bg-surface-container-low rounded-xl p-md shadow-sm h-[180px] flex flex-col justify-between border border-surface-variant/30">
 <div className="h-8 w-8 bg-surface-variant rounded-full animate-pulse"></div>
 <div>
 <div className="h-5 bg-surface-variant rounded-lg w-2/3 mb-xs animate-pulse"></div>
 <div className="h-3 bg-surface-variant rounded-lg w-full animate-pulse"></div>
 </div>
 </div>
 {/* Card 2 */}
 <div className="bg-surface-container-low rounded-xl p-md shadow-sm h-[180px] flex flex-col justify-between border border-surface-variant/30">
 <div className="h-8 w-8 bg-surface-variant rounded-full animate-pulse"></div>
 <div>
 <div className="h-5 bg-surface-variant rounded-lg w-1/2 mb-xs animate-pulse"></div>
 <div className="h-3 bg-surface-variant rounded-lg w-4/5 animate-pulse"></div>
 </div>
 </div>
 </div>

 {/* Text Block Skeleton */}
 <div className="bg-surface-container-low rounded-xl p-lg shadow-sm border border-surface-variant/30">
 <div className="h-6 bg-surface-variant rounded-lg w-1/4 mb-md animate-pulse"></div>
 <div className="space-y-sm">
 <div className="h-4 bg-surface-variant rounded-lg w-full animate-pulse"></div>
 <div className="h-4 bg-surface-variant rounded-lg w-[95%] animate-pulse"></div>
 <div className="h-4 bg-surface-variant rounded-lg w-[90%] animate-pulse"></div>
 <div className="h-4 bg-surface-variant rounded-lg w-3/4 animate-pulse"></div>
 </div>
 </div>
 </div>

 {/* Secondary Content Column (Sidebar) */}
 <div className=" flex flex-col gap-xl">
 {/* Progress/Stats Module Skeleton */}
 <div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-lg shadow-sm">
 <div className="h-5 bg-surface-variant rounded-lg w-1/2 mb-lg animate-pulse"></div>
 <div className="flex items-center gap-md mb-md">
 <div className="h-16 w-16 rounded-full border-4 border-surface-variant flex-shrink-0 animate-pulse"></div>
 <div className="flex-1">
 <div className="h-4 bg-surface-variant rounded-lg w-3/4 mb-xs animate-pulse"></div>
 <div className="h-3 bg-surface-variant rounded-lg w-1/2 animate-pulse"></div>
 </div>
 </div>
 <div className="space-y-md mt-lg">
 <div>
 <div className="flex justify-between mb-xs">
 <div className="h-3 bg-surface-variant rounded-lg w-1/3 animate-pulse"></div>
 <div className="h-3 bg-surface-variant rounded-lg w-1/6 animate-pulse"></div>
 </div>
 <div className="w-full bg-surface-variant rounded-full h-2 animate-pulse"></div>
 </div>
 <div>
 <div className="flex justify-between mb-xs">
 <div className="h-3 bg-surface-variant rounded-lg w-1/4 animate-pulse"></div>
 <div className="h-3 bg-surface-variant rounded-lg w-1/6 animate-pulse"></div>
 </div>
 <div className="w-full bg-surface-variant rounded-full h-2 animate-pulse"></div>
 </div>
 </div>
 </div>

 {/* List Module Skeleton */}
 <div className="bg-surface-container-low rounded-xl p-md shadow-sm border border-surface-variant/30">
 <div className="h-5 bg-surface-variant rounded-lg w-1/3 mb-md animate-pulse"></div>
 <ul className="space-y-md">
 <li className="flex items-center gap-sm">
 <div className="h-8 w-8 bg-surface-variant rounded-lg animate-pulse"></div>
 <div className="flex-1">
 <div className="h-4 bg-surface-variant rounded-lg w-2/3 mb-xs animate-pulse"></div>
 <div className="h-3 bg-surface-variant rounded-lg w-1/2 animate-pulse"></div>
 </div>
 </li>
 <li className="flex items-center gap-sm">
 <div className="h-8 w-8 bg-surface-variant rounded-lg animate-pulse"></div>
 <div className="flex-1">
 <div className="h-4 bg-surface-variant rounded-lg w-3/4 mb-xs animate-pulse"></div>
 <div className="h-3 bg-surface-variant rounded-lg w-1/3 animate-pulse"></div>
 </div>
 </li>
 <li className="flex items-center gap-sm">
 <div className="h-8 w-8 bg-surface-variant rounded-lg animate-pulse"></div>
 <div className="flex-1">
 <div className="h-4 bg-surface-variant rounded-lg w-1/2 mb-xs animate-pulse"></div>
 <div className="h-3 bg-surface-variant rounded-lg w-2/3 animate-pulse"></div>
 </div>
 </li>
 </ul>
 </div>
 </div>
 </div>
 </main>
 </div>
 );
}
