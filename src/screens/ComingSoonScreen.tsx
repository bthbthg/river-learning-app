import React from 'react';
import { useNavigate, useLocation } from 'react-router';
import { FEATURE_REGISTRY, FeatureMetadata } from '../lib/featureRegistry';

interface ComingSoonScreenProps {
 featureId?: string;
 customTitle?: string;
 customMessage?: string;
}

export default function ComingSoonScreen({
 featureId,
 customTitle,
 customMessage,
}: ComingSoonScreenProps) {
 const navigate = useNavigate();
 const location = useLocation();

 // Try to lookup feature from props or query/location state
 const stateFeatureId = (location.state as any)?.featureId || featureId;
 const feature: FeatureMetadata | undefined = stateFeatureId ? FEATURE_REGISTRY[stateFeatureId] : undefined;

 const title = customTitle || feature?.name || 'Tính năng này đang được phát triển';
 const description =
 customMessage ||
 feature?.description ||
 'RIVER chưa hoàn thiện phần này trong phiên bản hiện tại. Đội ngũ đang xây dựng tính năng này với sự cẩn trọng cao nhất.';

 const statusLabel =
 feature?.status === 'inDevelopment'
 ? 'Đang phát triển'
 : feature?.status === 'planned'
 ? 'Đang lên kế hoạch'
 : 'Sắp ra mắt';

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col antialiased selection:bg-primary-container selection:text-on-primary-container relative overflow-x-hidden">
 {/* Ambient background aura */}
 <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary-container/15 rounded-full blur-[100px] pointer-events-none -z-10"></div>

 {/* Header */}
 <header className="sticky top-0 w-full z-40 bg-surface/80 backdrop-blur-xl border-b border-surface-variant/30">
 <div className="flex justify-between items-center px-gutter h-16 max-w-7xl mx-auto w-full">
 <div 
 onClick={() => navigate('/home')}
 className="flex items-center gap-2 text-primary cursor-pointer active:scale-95 transition-transform"
 >
 <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 <span className="font-display-lg-mobile text-lg font-bold tracking-tight">RIVER</span>
 </div>
 <button 
 onClick={() => navigate(-1)}
 className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors active:scale-95"
 aria-label="Đóng"
 >
 <span className="material-symbols-outlined text-xl">close</span>
 </button>
 </div>
 </header>

 {/* Main Content */}
 <main className="flex-1 flex flex-col items-center justify-center px-gutter py-24 max-w-lg mx-auto w-full text-center">
 {/* Status Badge */}
 <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container/30 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-6 animate-in fade-in duration-300">
 <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
 <span>{statusLabel}</span>
 </div>

 {/* Abstract Icon Vessel */}
 <div className="w-24 h-24 rounded-3xl bg-surface-container-low border border-surface-variant/50 flex items-center justify-center text-primary shadow-ambient mb-6 relative">
 <div className="absolute inset-0 bg-primary/5 rounded-3xl blur-md"></div>
 <span className="material-symbols-outlined text-4xl relative z-10" style={{ fontVariationSettings:"'FILL' 0, 'wght' 250" }}>
 {feature?.icon || 'handyman'}
 </span>
 </div>

 {/* Typography */}
 <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-bold mb-3 tracking-tight">
 {title}
 </h1>

 <p className="font-body-md text-body-md text-on-surface-variant max-w-sm mb-8 leading-relaxed">
 {description}
 </p>

 {/* Action Buttons */}
 <div className="flex flex-col items-center gap-3 w-full max-w-xs">
 <button
 onClick={() => navigate(-1)}
 className="w-full py-3.5 px-6 rounded-full bg-surface-container-low text-primary font-label-md text-label-md border border-outline-variant/30 hover:bg-surface-container transition-all active:scale-95 duration-200 cursor-pointer"
 >
 Quay lại
 </button>
 <button
 onClick={() => navigate('/home')}
 className="w-full py-3.5 px-6 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-md hover:bg-primary/95 transition-all active:scale-95 duration-200 cursor-pointer font-semibold"
 >
 Về trang chủ
 </button>
 </div>
 </main>
 </div>
 );
}
