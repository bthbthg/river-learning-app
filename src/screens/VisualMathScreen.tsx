import { TopAppBar } from '../components/SharedUI';
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { materialService, StoredMaterial } from '../services/MaterialService';
import { generateSourceGroundedVisualMath } from '../services/DeterministicTransformer';
import { audioService } from '../services/AudioService';

export default function VisualMathScreen() {
 const navigate = useNavigate();
 const location = useLocation();

 const [material, setMaterial] = useState<StoredMaterial | null>(null);
 const [mathData, setMathData] = useState<{
 title: string;
 formula: string;
 steps: { stepNumber: number; title: string; description: string; mathExpr: string }[];
 visualModel?: { type: string; total: number; highlightedPortion: number; label: string };
 practicalTakeaway?: string;
 } | null>(null);
 const [isLoading, setIsLoading] = useState(true);

 // Interactive local math model exploration
 const [percentage, setPercentage] = useState(15);
 const [totalAmount, setTotalAmount] = useState(500000);

 const discountAmount = Math.round(totalAmount * (percentage / 100));
 const finalAmount = totalAmount - discountAmount;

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
 if (mat.transformations?.visualMath) {
 setMathData(mat.transformations.visualMath);
 if (mat.transformations.visualMath.visualModel?.highlightedPortion) {
 setPercentage(mat.transformations.visualMath.visualModel.highlightedPortion);
 }
 setIsLoading(false);
 } else {
 try {
 const data = await materialService.transformMaterial({
 sourceText: mat.sourceText,
 transformType: 'visualMath'
 });
 setMathData(data);
 if (data.visualModel?.highlightedPortion) {
 setPercentage(data.visualModel.highlightedPortion);
 }
 mat.transformations = { ...(mat.transformations || {}), visualMath: data };
 await materialService.saveMaterial(mat);
 } catch (e) {
 const fallbackMath = generateSourceGroundedVisualMath(mat.sourceText, mat.understanding);
 setMathData(fallbackMath);
 if (fallbackMath.visualModel?.highlightedPortion) {
 setPercentage(fallbackMath.visualModel.highlightedPortion);
 }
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
 const lesson = materialService.compileToLesson(material, 'visualMath');
 navigate(`/lesson/${lesson.lessonId}`);
 };

 return (
 <div className="bg-background text-on-background font-sans antialiased min-h-full pb-28 pt-16">
 {/* TopAppBar */}
 <TopAppBar
 title="RIVER Toán trực quan"
 showBack
 onBack={() => navigate('/transformation/choice', { state: { materialId: material?.materialId } })}
 />

 {/* Main Content */}
 <main className="pt-4 max-w-4xl mx-auto px-4 space-y-6">
 <section className="text-center space-y-2">
 <span className="inline-block px-3.5 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider">
 {material?.subject || 'Toán'} • Mô hình trực quan
 </span>
 <h1 className="text-2xl font-bold text-on-surface">
 {mathData?.title || material?.title || 'Trực quan hóa Toán học'}
 </h1>
 <p className="text-xs text-on-surface-variant max-w-md mx-auto">
 Chuyển đổi công thức trừu tượng thành các khối tỷ lệ và thanh mô hình dễ hiểu.
 </p>
 </section>

 {isLoading ? (
 <div className="py-24 text-center space-y-3">
 <span className="material-symbols-outlined text-4xl text-primary animate-spin">
 progress_activity
 </span>
 <p className="text-xs text-on-surface-variant">Đang phân tích mô hình toán học từ tài liệu...</p>
 </div>
 ) : (
 <div className="space-y-6">
 {/* Interactive Model Box */}
 <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-xs border border-surface-variant/60 space-y-5">
 <div className="flex items-center justify-between">
 <h3 className="text-sm font-bold text-primary uppercase tracking-wider flex items-center gap-2">
 <span className="material-symbols-outlined text-lg">functions</span>
 <span>Công thức cốt lõi: {mathData?.formula}</span>
 </h3>
 </div>

 {/* Visual Proportion Bar */}
 <div className="space-y-2 bg-surface-container-low p-4 rounded-2xl border border-surface-variant/40">
 <div className="flex justify-between text-xs font-semibold text-on-surface">
 <span>Mô hình thanh tỷ lệ giảm giá ({percentage}%)</span>
 <span className="text-primary font-bold">{percentage}%</span>
 </div>

 <div className="w-full h-8 bg-surface-variant rounded-xl overflow-hidden flex">
 <div
 className="bg-primary flex items-center justify-center text-white text-[11px] font-bold transition-all duration-300"
 style={{ width: `${percentage}%` }}
 >
 {percentage >= 10 ? `Giảm ${percentage}%` : ''}
 </div>
 <div
 className="bg-secondary-container flex items-center justify-center text-on-secondary-container text-[11px] font-bold transition-all duration-300 flex-1"
 >
 Thanh toán ({100 - percentage}%)
 </div>
 </div>

 {/* Slider Control */}
 <div className="pt-2 flex items-center gap-3">
 <span className="text-[11px] text-on-surface-variant">Điều chỉnh tỷ lệ %:</span>
 <input
 type="range"
 min="5"
 max="50"
 step="5"
 value={percentage}
 onChange={(e) => {
 audioService.playClickSound();
 setPercentage(parseInt(e.target.value));
 }}
 className="flex-1 accent-primary cursor-pointer"
 />
 <span className="text-xs font-bold text-primary w-8">{percentage}%</span>
 </div>
 </div>

 {/* Numeric Calculation Result */}
 <div className="grid grid-cols-1 gap-3">
 <div className="p-3.5 rounded-2xl bg-surface-container-low border border-surface-variant/30 text-center">
 <div className="text-[10px] text-on-surface-variant font-medium">Giá gốc</div>
 <div className="text-sm font-bold text-on-surface mt-0.5">{totalAmount.toLocaleString()}đ</div>
 </div>
 <div className="p-3.5 rounded-2xl bg-primary/10 border border-primary/20 text-center">
 <div className="text-[10px] text-primary font-bold">Số tiền giảm (-{percentage}%)</div>
 <div className="text-sm font-bold text-primary mt-0.5">{discountAmount.toLocaleString()}đ</div>
 </div>
 <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500/20 text-center">
 <div className="text-[10px] text-emerald-700 dark:text-emerald-300 font-bold">Thực tế thanh toán</div>
 <div className="text-sm font-bold text-emerald-700 dark:text-emerald-300 mt-0.5">{finalAmount.toLocaleString()}đ</div>
 </div>
 </div>
 </div>

 {/* Step by Step Breakdown */}
 {mathData?.steps && mathData.steps.length > 0 && (
 <div className="bg-surface-container-lowest rounded-3xl p-6 border border-surface-variant/60 shadow-xs space-y-4">
 <h3 className="text-sm font-bold text-primary uppercase tracking-wider flex items-center gap-2">
 <span className="material-symbols-outlined text-base">format_list_numbered</span>
 <span>Các bước tính toán chi tiết</span>
 </h3>

 <div className="space-y-3">
 {mathData.steps.map((st, idx) => (
 <div key={idx} className="p-4 rounded-2xl bg-surface-container-low border border-surface-variant/40 space-y-1">
 <div className="flex items-center justify-between">
 <span className="text-xs font-bold text-primary">{st.title}</span>
 <span className="text-xs font-mono font-bold bg-surface px-2.5 py-0.5 rounded-lg border border-surface-variant/60">
 {st.mathExpr}
 </span>
 </div>
 <p className="text-xs text-on-surface-variant">{st.description}</p>
 </div>
 ))}
 </div>
 </div>
 )}

 {/* Practical Takeaway */}
 {mathData?.practicalTakeaway && (
 <div className="bg-primary/5 rounded-3xl p-5 border border-primary/20 text-xs text-on-surface flex items-start gap-2.5">
 <span className="material-symbols-outlined text-primary text-lg shrink-0 mt-0.5">lightbulb</span>
 <div>
 <span className="font-bold text-primary">Ứng dụng thực tế: </span>
 {mathData.practicalTakeaway}
 </div>
 </div>
 )}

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
