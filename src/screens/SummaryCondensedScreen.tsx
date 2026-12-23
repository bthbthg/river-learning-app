import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { materialService, StoredMaterial } from '../services/MaterialService';
import { generateSourceGroundedSummary } from '../services/DeterministicTransformer';

export default function SummaryCondensedScreen() {
 const navigate = useNavigate();
 const location = useLocation();

 const [material, setMaterial] = useState<StoredMaterial | null>(null);
 const [summaryData, setSummaryData] = useState<{
 keyTakeaways: string[];
 quickCheck?: string;
 glossary?: { term: string; meaning: string }[];
 } | null>(null);
 const [isLoading, setIsLoading] = useState(true);

 useEffect(() => {
 const init = async () => {
 const stateMatId = (location.state as any)?.materialId;
 let mat: StoredMaterial | null = null;
 if (stateMatId) {
 mat = await materialService.getMaterial(stateMatId);
 }
 if (!mat) {
 mat = materialService.getCurrentMaterial();
 }
 setMaterial(mat);

 if (mat) {
 // If already cached
 if (mat.transformations?.summary) {
 setSummaryData(mat.transformations.summary);
 setIsLoading(false);
 } else {
 try {
 const data = await materialService.transformMaterial({
 sourceText: mat.sourceText,
 transformType: 'summary'
 });
 setSummaryData(data);
 mat.transformations = { ...(mat.transformations || {}), summary: data };
 await materialService.saveMaterial(mat);
 } catch (e) {
 setSummaryData(generateSourceGroundedSummary(mat.sourceText, mat.understanding));
 } finally {
 setIsLoading(false);
 }
 }
 } else {
 setIsLoading(false);
 }
 };

 init();
 }, [location.state]);

 const handleStartLearning = () => {
 if (!material) return;
 const lesson = materialService.compileToLesson(material, 'summary');
 navigate(`/lesson/${lesson.lessonId}`);
 };

 return (
 <div className="min-h-full flex flex-col font-sans bg-background text-on-background antialiased selection:bg-primary-container selection:text-on-primary-container pb-28">
 {/* TopAppBar */}
 <header className="bg-surface/80 backdrop-blur-md shadow-sm sticky top-0 w-full z-50 h-16 flex justify-between items-center px-4 max-w-7xl mx-auto left-0 right-0">
 <button
 onClick={() => navigate('/transformation/choice', { state: { materialId: material?.materialId } })}
 className="p-2 rounded-full text-on-surface-variant hover:bg-surface-variant/50 transition-colors cursor-pointer"
 >
 <span className="material-symbols-outlined text-xl">arrow_back</span>
 </button>
 <div
 onClick={() => navigate('/home')}
 className="flex items-center gap-1.5 text-primary hover:opacity-80 transition-opacity active:scale-95 cursor-pointer"
 >
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 1" }}>
 water_drop
 </span>
 <span className="font-bold text-2xl tracking-tighter text-primary">RIVER</span>
 </div>
 <div className="w-10"></div>
 </header>

 {/* Main Content Canvas */}
 <main className="flex-grow pt-4 px-4 max-w-4xl mx-auto w-full space-y-6">
 {/* Header Section */}
 <div>
 <div className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full mb-3 shadow-xs">
 <span className="material-symbols-outlined text-sm">summarize</span>
 <span className="text-xs font-bold uppercase tracking-wider">
 {material ? `${material.subject} • Tóm tắt rút gọn` : 'Bản tóm tắt'}
 </span>
 </div>
 <h1 className="text-2xl font-bold text-on-background mb-2">
 {material?.title || 'Rút gọn cốt lõi'}
 </h1>
 <p className="text-sm text-on-surface-variant">
 Tổng hợp những điểm cốt lõi nhất được trích xuất từ tài liệu của bạn.
 </p>
 </div>

 {isLoading ? (
 <div className="py-20 text-center space-y-3">
 <span className="material-symbols-outlined text-4xl text-primary animate-spin">
 progress_activity
 </span>
 <p className="text-xs text-on-surface-variant">Đang trích xuất tóm tắt từ tài liệu...</p>
 </div>
 ) : (
 <>
 {/* Bento Grid Layout */}
 <div className="grid grid-cols-1 gap-6">
 {/* Key Points Section */}
 <div className=" bg-surface-container-lowest rounded-3xl p-6 shadow-xs border border-surface-variant/60 space-y-6">
 <div className="flex items-center gap-2 text-primary">
 <span className="material-symbols-outlined text-2xl">lightbulb</span>
 <h2 className="text-lg font-bold text-on-surface">Điểm cốt lõi cần nhớ</h2>
 </div>

 <ul className="space-y-4">
 {(summaryData?.keyTakeaways || []).map((point, idx) => (
 <li key={idx} className="flex gap-4 items-start">
 <div className="shrink-0 w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center font-bold text-xs text-primary mt-0.5">
 {idx + 1}
 </div>
 <p className="text-sm text-on-surface leading-relaxed">{point}</p>
 </li>
 ))}
 </ul>

 {summaryData?.quickCheck && (
 <div className="p-4 rounded-2xl bg-primary-container/20 border border-primary/20 space-y-1">
 <span className="text-xs font-bold text-primary flex items-center gap-1.5">
 <span className="material-symbols-outlined text-[16px]">quiz</span>
 <span>Câu hỏi tự kiểm tra nhanh:</span>
 </span>
 <p className="text-xs text-on-surface">{summaryData.quickCheck}</p>
 </div>
 )}
 </div>

 {/* Glossary Section */}
 <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-xs border border-surface-variant/60 space-y-4 h-fit">
 <div className="flex items-center gap-2 text-secondary">
 <span className="material-symbols-outlined text-2xl">tag</span>
 <h2 className="text-base font-bold text-on-surface">Thuật ngữ chính</h2>
 </div>

 <div className="space-y-3">
 {(summaryData?.glossary || []).map((item, idx) => (
 <div key={idx} className="p-3 rounded-xl bg-surface-container-low border border-surface-variant/40">
 <div className="text-xs font-bold text-primary">{item.term}</div>
 <div className="text-[11px] text-on-surface-variant mt-0.5">{item.meaning}</div>
 </div>
 ))}
 {(!summaryData?.glossary || summaryData.glossary.length === 0) && (
 <p className="text-xs text-on-surface-variant">Không có thuật ngữ phức tạp.</p>
 )}
 </div>
 </div>
 </div>

 {/* Action Bar */}
 <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-surface-variant/30">
 <button
 onClick={() => navigate('/transformation/choice', { state: { materialId: material?.materialId } })}
 className="px-5 py-2.5 rounded-full bg-surface-container border border-surface-variant text-xs font-semibold text-on-surface hover:bg-surface-container-high cursor-pointer"
 >
 Thử cách chuyển đổi khác
 </button>

 <button
 onClick={handleStartLearning}
 className="px-7 py-3 rounded-full bg-primary text-on-primary text-xs font-bold shadow-md hover:bg-primary/90 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
 >
 <span className="material-symbols-outlined text-[18px]">school</span>
 <span>Bắt đầu học bài học này</span>
 </button>
 </div>
 </>
 )}
 </main>
 </div>
 );
}
