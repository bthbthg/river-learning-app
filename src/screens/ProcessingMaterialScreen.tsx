import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { materialService, StoredMaterial } from '../services/MaterialService';

export default function ProcessingMaterialScreen() {
 const navigate = useNavigate();
 const location = useLocation();

 const [material, setMaterial] = useState<StoredMaterial | null>(null);
 const [stageIndex, setStageIndex] = useState(0);
 const [progressPercent, setProgressPercent] = useState(15);
 const [errorMessage, setErrorMessage] = useState<string | null>(null);
 const [isProcessing, setIsProcessing] = useState(true);

 const processingStages = [
 'Đang đọc cấu trúc tài liệu...',
 'Đang phân tích ý chính & khái niệm cốt lõi...',
 'Đang trích xuất thuật ngữ & định nghĩa...',
 'Chuẩn bị các chế độ chuyển đổi bài học...'
 ];

 const hasStartedRef = useRef(false);

 const startUnderstanding = async (mat: StoredMaterial) => {
 setIsProcessing(true);
 setErrorMessage(null);
 setProgressPercent(20);
 setStageIndex(0);

 const stepInterval = setInterval(() => {
 setStageIndex((prev) => Math.min(prev + 1, processingStages.length - 1));
 setProgressPercent((prev) => Math.min(prev + 22, 88));
 }, 600);

 try {
 // Real API request to Gemini Document Understanding endpoint
 const understanding = await materialService.understandMaterial(mat.sourceText);

 clearInterval(stepInterval);
 setProgressPercent(100);

 // Update material with understanding
 const updatedMaterial: StoredMaterial = {
 ...mat,
 title: mat.title || understanding.title,
 subject: mat.subject || understanding.subject,
 understanding
 };

 await materialService.saveMaterial(updatedMaterial);
 materialService.setCurrentMaterial(updatedMaterial);

 setTimeout(() => {
 navigate('/transformation/choice', {
 state: { materialId: updatedMaterial.materialId }
 });
 }, 500);
 } catch (err: any) {
 clearInterval(stepInterval);
 setIsProcessing(false);
 console.error('Processing material error:', err);
 setErrorMessage(err.message || 'Không thể phân tích tài liệu. Vui lòng thử lại.');
 }
 };

 useEffect(() => {
 if (hasStartedRef.current) return;
 hasStartedRef.current = true;

 const init = async () => {
 const stateMatId = (location.state as any)?.materialId;
 let targetMat: StoredMaterial | null = null;

 if (stateMatId) {
 targetMat = await materialService.getMaterial(stateMatId);
 }
 if (!targetMat) {
 targetMat = materialService.getCurrentMaterial();
 }

 if (!targetMat || !targetMat.sourceText || !targetMat.sourceText.trim()) {
 setIsProcessing(false);
 setErrorMessage('Chưa có nội dung tài liệu để xử lý.');
 return;
 }

 setMaterial(targetMat);
 startUnderstanding(targetMat);
 };

 init();
 }, [location.state]);

 const handleRetry = () => {
 if (material) {
 startUnderstanding(material);
 } else {
 navigate('/upload');
 }
 };

 return (
 <div className="bg-surface text-on-surface min-h-full flex items-center justify-center font-sans overflow-hidden px-4 antialiased">
 <main className="w-full max-w-md flex flex-col items-center text-center">
 {/* Abstract Flow Line Animation */}
 <div className="relative w-full h-44 mb-6 flex items-center justify-center">
 <div className="absolute inset-0 opacity-25 pointer-events-none">
 <svg className="w-full h-full text-primary" preserveAspectRatio="none" viewBox="0 0 100 100">
 <path
 className="animate-pulse"
 d="M0,50 Q25,30 50,50 T100,50"
 fill="none"
 stroke="currentColor"
 strokeWidth="0.8"
 />
 <path
 className="animate-pulse"
 d="M0,60 Q30,40 60,60 T100,60"
 fill="none"
 stroke="currentColor"
 strokeWidth="0.5"
 style={{ animationDelay: '1s' }}
 />
 </svg>
 </div>

 {/* Central Animated Badge */}
 <div className={`rounded-3xl p-6 shadow-ambient relative z-10 transition-all ${
 errorMessage ? 'bg-error-container/30 text-error' : 'bg-surface-container-high text-primary'
 }`}>
 <span
 className={`material-symbols-outlined text-4xl ${isProcessing ? 'animate-spin' : ''}`}
 style={{ fontVariationSettings:"'FILL' 1" }}
 >
 {errorMessage ? 'error' : isProcessing ? 'progress_activity' : 'auto_awesome'}
 </span>
 </div>
 </div>

 {/* Material Context Preview */}
 {material && (
 <div className="mb-4">
 <span className="text-[10px] font-bold uppercase tracking-wider text-primary px-3 py-1 rounded-full bg-primary/10">
 {material.subject} • {material.title}
 </span>
 </div>
 )}

 {/* Status Text / Error Box */}
 {errorMessage ? (
 <div className="space-y-4 w-full animate-in fade-in duration-200">
 <h2 className="text-lg font-bold text-error">
 Không thể xử lý tài liệu
 </h2>
 <p className="text-xs text-on-surface-variant max-w-sm mx-auto leading-relaxed">
 {errorMessage}
 </p>
 <div className="flex justify-center gap-3 pt-2">
 <button
 onClick={() => navigate('/upload')}
 className="px-5 py-2.5 rounded-full bg-surface-container border border-surface-variant text-xs font-semibold text-on-surface hover:bg-surface-container-high cursor-pointer"
 >
 Quay lại tải lên
 </button>
 <button
 onClick={handleRetry}
 className="px-6 py-2.5 rounded-full bg-primary text-on-primary text-xs font-bold shadow-sm hover:opacity-90 active:scale-95 cursor-pointer"
 >
 Thử lại
 </button>
 </div>
 </div>
 ) : (
 <div className="space-y-4 w-full">
 <h2 className="text-lg font-bold text-on-surface transition-all duration-300">
 {processingStages[stageIndex]}
 </h2>

 {/* Progress Bar */}
 <div className="w-full max-w-[260px] mx-auto h-2 bg-surface-variant rounded-full overflow-hidden relative">
 <div
 className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
 style={{ width: `${progressPercent}%` }}
 ></div>
 </div>

 <p className="text-xs text-on-surface-variant opacity-75">
 RIVER đang chuyển đổi nội dung bằng trí tuệ nhân tạo Gemini...
 </p>
 </div>
 )}
 </main>
 </div>
 );
}
