import { TopAppBar } from '../components/SharedUI';
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { materialService, StoredMaterial } from '../services/MaterialService';
import { generateSourceGroundedLiteral } from '../services/DeterministicTransformer';

export default function LiteralExplanationScreen() {
 const navigate = useNavigate();
 const location = useLocation();

 const [material, setMaterial] = useState<StoredMaterial | null>(null);
 const [literalData, setLiteralData] = useState<{
 directMeaning: string;
 figurativeMeaning: string;
 context: string;
 concreteExamples: string[];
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
 if (mat.transformations?.literal) {
 setLiteralData(mat.transformations.literal);
 setIsLoading(false);
 } else {
 try {
 const data = await materialService.transformMaterial({
 sourceText: mat.sourceText,
 transformType: 'literal'
 });
 setLiteralData(data);
 mat.transformations = { ...(mat.transformations || {}), literal: data };
 await materialService.saveMaterial(mat);
 } catch (e) {
 setLiteralData(generateSourceGroundedLiteral(mat.sourceText, mat.understanding));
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
 const lesson = materialService.compileToLesson(material, 'literal');
 navigate(`/lesson/${lesson.lessonId}`);
 };

 return (
 <div className="bg-background text-on-background min-h-full pb-28 flex flex-col font-sans antialiased">
 {/* Top Navigation */}
 <TopAppBar
 title="RIVER Giải nghĩa trực tiếp"
 showBack
 onBack={() => navigate('/transformation/choice', { state: { materialId: material?.materialId } })}
 />

 {/* Main Content */}
 <main className="flex-grow pt-4 px-4 max-w-3xl mx-auto w-full space-y-6">
 <div className="text-center space-y-2">
 <span className="inline-block px-3.5 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider">
 {material?.subject} • Giải nghĩa chi tiết
 </span>
 <h1 className="text-2xl font-bold text-on-surface">
 {material?.title || 'Giải thích trực tiếp'}
 </h1>
 <p className="text-xs text-on-surface-variant max-w-md mx-auto">
 Tách biệt rõ ràng giữa nghĩa tường minh (nghĩa đen) và nghĩa hàm ẩn (nghĩa bóng) để thấu suốt bản chất văn bản.
 </p>
 </div>

 {isLoading ? (
 <div className="py-24 text-center space-y-3">
 <span className="material-symbols-outlined text-4xl text-primary animate-spin">
 progress_activity
 </span>
 <p className="text-xs text-on-surface-variant">Đang phân tích nghĩa tường minh và hàm ẩn từ tài liệu...</p>
 </div>
 ) : (
 <div className="space-y-6">
 {/* 1. Direct Meaning */}
 <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-xs border border-surface-variant/60 space-y-3">
 <div className="flex items-center gap-3">
 <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs">
 1
 </div>
 <h2 className="text-base font-bold text-on-surface">Nghĩa trực tiếp (Nghĩa đen)</h2>
 </div>
 <p className="text-sm text-on-surface leading-relaxed pl-1">
 {literalData?.directMeaning}
 </p>
 </section>

 {/* 2. Figurative Meaning */}
 {literalData?.figurativeMeaning && (
 <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-xs border border-surface-variant/60 space-y-3">
 <div className="flex items-center gap-3">
 <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-xs">
 2
 </div>
 <h2 className="text-base font-bold text-on-surface">Nghĩa hàm ẩn / Ẩn dụ sâu xa</h2>
 </div>
 <p className="text-sm text-on-surface leading-relaxed pl-1">
 {literalData.figurativeMeaning}
 </p>
 </section>
 )}

 {/* 3. Context & Concrete Examples */}
 <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-xs border border-surface-variant/60 space-y-3">
 <div className="flex items-center gap-3">
 <div className="w-8 h-8 rounded-full bg-surface-variant text-on-surface-variant flex items-center justify-center font-bold text-xs">
 3
 </div>
 <h2 className="text-base font-bold text-on-surface">Bối cảnh & Ví dụ minh họa</h2>
 </div>
 <p className="text-xs text-on-surface-variant leading-relaxed pl-1">
 {literalData?.context}
 </p>
 <div className="space-y-2 pt-1">
 {(literalData?.concreteExamples || []).map((ex, idx) => (
 <div key={idx} className="bg-surface-container-low p-3 rounded-2xl border border-surface-variant/40 text-xs text-on-surface">
 <span className="font-bold text-primary">Minh họa {idx + 1}: </span>
 <span>{ex}</span>
 </div>
 ))}
 </div>
 </section>

 {/* Actions */}
 <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-surface-variant/30">
 <button
 onClick={() => navigate('/transformation/choice', { state: { materialId: material?.materialId } })}
 className="px-5 py-2.5 rounded-full bg-surface-container border border-surface-variant text-xs font-semibold text-on-surface hover:bg-surface-container-high cursor-pointer"
 >
 Thử cách khác
 </button>

 <button
 onClick={handleStartLearning}
 className="px-7 py-3 rounded-full bg-primary text-on-primary text-xs font-bold shadow-md hover:bg-primary/90 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
 >
 <span className="material-symbols-outlined text-[18px]">school</span>
 <span>Bắt đầu bài học với RIVER</span>
 </button>
 </div>
 </div>
 )}
 </main>
 </div>
 );
}
