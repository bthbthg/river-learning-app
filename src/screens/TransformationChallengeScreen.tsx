import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { materialService, StoredMaterial } from '../services/MaterialService';
import { generateSourceGroundedChallenge } from '../services/DeterministicTransformer';

export default function TransformationChallengeScreen() {
 const navigate = useNavigate();
 const location = useLocation();

 const [material, setMaterial] = useState<StoredMaterial | null>(null);
 const [challengeData, setChallengeData] = useState<{
 scenario: string;
 mission: string;
 clues: string[];
 reflection: string;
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
 if (mat.transformations?.challenge) {
 setChallengeData(mat.transformations.challenge);
 setIsLoading(false);
 } else {
 try {
 const data = await materialService.transformMaterial({
 sourceText: mat.sourceText,
 transformType: 'challenge'
 });
 setChallengeData(data);
 mat.transformations = { ...(mat.transformations || {}), challenge: data };
 await materialService.saveMaterial(mat);
 } catch (e) {
 setChallengeData(generateSourceGroundedChallenge(mat.sourceText, mat.understanding));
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
 const lesson = materialService.compileToLesson(material, 'challenge');
 navigate(`/lesson/${lesson.lessonId}`);
 };

 return (
 <div className="min-h-full flex flex-col font-sans bg-background text-on-background antialiased selection:bg-primary-container selection:text-on-primary-container pb-28">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm flex justify-between items-center px-4 max-w-7xl mx-auto h-16 left-0 right-0">
 <button
 onClick={() => navigate('/transformation/choice', { state: { materialId: material?.materialId } })}
 className="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 flex items-center justify-center p-2 rounded-full hover:bg-surface-variant/50 cursor-pointer"
 >
 <span className="material-symbols-outlined text-xl">arrow_back</span>
 </button>
 <div className="flex items-center gap-1 text-primary">
 <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 military_tech
 </span>
 <span className="font-bold text-xl tracking-tighter uppercase">RIVER Challenge</span>
 </div>
 <div className="w-10"></div>
 </header>

 {/* Main Content */}
 <main className="flex-grow pt-4 px-4 max-w-3xl mx-auto w-full space-y-6">
 <section className="text-center space-y-2">
 <span className="inline-block px-3.5 py-1 bg-secondary-container text-on-secondary-container text-xs font-bold rounded-full uppercase tracking-wider">
 {material?.subject} • Tình huống thực tiễn
 </span>
 <h1 className="text-2xl font-bold text-on-surface">
 Thử thách áp dụng thực tế
 </h1>
 <p className="text-xs text-on-surface-variant max-w-md mx-auto">
 Học tập qua ngữ cảnh và tình huống thực tế giúp kiến thức trở nên sống động và ghi nhớ sâu sắc.
 </p>
 </section>

 {isLoading ? (
 <div className="py-24 text-center space-y-3">
 <span className="material-symbols-outlined text-4xl text-primary animate-spin">
 progress_activity
 </span>
 <p className="text-xs text-on-surface-variant">Đang xây dựng kịch bản thử thách từ tài liệu...</p>
 </div>
 ) : (
 <div className="space-y-6">
 {/* Scenario Box */}
 <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-xs border border-surface-variant/60 space-y-4">
 <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider">
 <span className="material-symbols-outlined text-xl">travel_explore</span>
 <span>Bối cảnh tình huống</span>
 </div>
 <p className="text-sm text-on-surface leading-relaxed">
 {challengeData?.scenario}
 </p>
 </div>

 {/* Mission Box */}
 <div className="bg-primary/5 rounded-3xl p-6 border border-primary/20 shadow-xs space-y-3">
 <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider">
 <span className="material-symbols-outlined text-xl">flag</span>
 <span>Nhiệm vụ của bạn</span>
 </div>
 <p className="text-sm font-semibold text-on-surface leading-relaxed">
 🎯 {challengeData?.mission}
 </p>
 </div>

 {/* Clues Box */}
 <div className="bg-surface-container-lowest rounded-3xl p-6 border border-surface-variant/60 shadow-xs space-y-3">
 <div className="flex items-center gap-2 text-secondary font-bold text-sm uppercase tracking-wider">
 <span className="material-symbols-outlined text-xl">search</span>
 <span>Manh mối gợi ý từ tài liệu</span>
 </div>
 <ul className="space-y-2">
 {(challengeData?.clues || []).map((clue, idx) => (
 <li key={idx} className="flex items-start gap-2.5 text-xs text-on-surface bg-surface-container-low p-3 rounded-2xl border border-surface-variant/30">
 <span className="w-5 h-5 rounded-full bg-secondary/15 text-secondary text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
 {idx + 1}
 </span>
 <span className="leading-relaxed">{clue}</span>
 </li>
 ))}
 </ul>
 </div>

 {/* Reflection Box */}
 {challengeData?.reflection && (
 <div className="bg-surface-container-lowest rounded-3xl p-6 border border-surface-variant/60 shadow-xs space-y-2">
 <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
 <span className="material-symbols-outlined text-lg">psychology_alt</span>
 <span>Câu hỏi suy ngẫm</span>
 </div>
 <p className="text-xs text-on-surface leading-relaxed italic">
"{challengeData.reflection}"
 </p>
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
