import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { materialService, StoredMaterial } from '../services/MaterialService';
import { generateSourceGroundedAudio } from '../services/DeterministicTransformer';

export default function TransformationAudioScreen() {
 const navigate = useNavigate();
 const location = useLocation();

 const [material, setMaterial] = useState<StoredMaterial | null>(null);
 const [audioData, setAudioData] = useState<{
 title: string;
 estimatedSeconds: number;
 spokenScript: string;
 sections: { timestamp: string; title: string; text: string }[];
 } | null>(null);
 const [isLoading, setIsLoading] = useState(true);

 // Audio Playback
 const [isPlaying, setIsPlaying] = useState(false);
 const [activeSection, setActiveSection] = useState(0);
 const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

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
 if (mat.transformations?.audio) {
 setAudioData(mat.transformations.audio);
 setIsLoading(false);
 } else {
 try {
 const data = await materialService.transformMaterial({
 sourceText: mat.sourceText,
 transformType: 'audio'
 });
 setAudioData(data);
 mat.transformations = { ...(mat.transformations || {}), audio: data };
 await materialService.saveMaterial(mat);
 } catch (e) {
 setAudioData(generateSourceGroundedAudio(mat.sourceText, mat.understanding));
 } finally {
 setIsLoading(false);
 }
 }
 } else {
 setIsLoading(false);
 }
 };

 init();

 return () => {
 if ('speechSynthesis' in window) {
 window.speechSynthesis.cancel();
 }
 };
 }, [location.state]);

 const togglePlay = () => {
 if (!('speechSynthesis' in window)) {
 alert('Trình duyệt chưa hỗ trợ phát giọng đọc tự động.');
 return;
 }

 if (isPlaying) {
 window.speechSynthesis.cancel();
 setIsPlaying(false);
 } else {
 const textToRead = audioData?.spokenScript || material?.sourceText || '';
 const utter = new SpeechSynthesisUtterance(textToRead);
 utter.lang = 'vi-VN';
 utter.rate = 0.95;
 utter.pitch = 1.0;

 utter.onend = () => setIsPlaying(false);
 utter.onerror = () => setIsPlaying(false);

 utteranceRef.current = utter;
 window.speechSynthesis.speak(utter);
 setIsPlaying(true);
 }
 };

 const handleStartLearning = () => {
 if (!material) return;
 const lesson = materialService.compileToLesson(material, 'audio');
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
 water_drop
 </span>
 <span className="font-bold text-xl tracking-tighter uppercase">RIVER Audio</span>
 </div>
 <div className="w-10"></div>
 </header>

 {/* Main Content */}
 <main className="flex-grow pt-4 px-4 max-w-4xl mx-auto w-full space-y-6">
 <section className="text-center space-y-2">
 <span className="inline-block px-3.5 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider">
 {material?.subject} • Bản thu & Kịch bản đọc
 </span>
 <h1 className="text-2xl font-bold text-on-surface">
 {audioData?.title || material?.title || 'Phiên bản Audio'}
 </h1>
 <p className="text-xs text-on-surface-variant max-w-md mx-auto">
 Học bằng thính giác với kịch bản được viết tự nhiên theo nhịp điệu bài giảng êm dịu.
 </p>
 </section>

 {isLoading ? (
 <div className="py-24 text-center space-y-3">
 <span className="material-symbols-outlined text-4xl text-primary animate-spin">
 progress_activity
 </span>
 <p className="text-xs text-on-surface-variant">Đang tạo kịch bản âm thanh từ tài liệu...</p>
 </div>
 ) : (
 <div className="space-y-6">
 {/* Player Card */}
 <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-xs border border-surface-variant/60 space-y-4">
 <div className="flex items-center justify-between">
 <div className="flex items-center gap-3">
 <button
 onClick={togglePlay}
 className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md hover:opacity-90 active:scale-95 transition-all cursor-pointer"
 >
 <span className="material-symbols-outlined text-2xl">
 {isPlaying ? 'pause' : 'play_arrow'}
 </span>
 </button>
 <div>
 <div className="text-sm font-bold text-on-surface">
 {isPlaying ? 'Đang phát giọng đọc bài học...' : 'Sẵn sàng phát âm thanh'}
 </div>
 <div className="text-xs text-on-surface-variant">
 Ước tính: ~{audioData?.estimatedSeconds || 90} giây • Giọng đọc tiếng Việt tự nhiên
 </div>
 </div>
 </div>

 <div className="text-xs text-primary font-bold bg-primary/10 px-3 py-1.5 rounded-full flex items-center gap-1">
 <span className={`w-2 h-2 rounded-full bg-primary ${isPlaying ? 'animate-ping' : ''}`}></span>
 <span>{isPlaying ? 'Đang đọc' : 'Tạm dừng'}</span>
 </div>
 </div>
 </div>

 {/* Transcript & Sections */}
 <div className="bg-surface-container-lowest rounded-3xl p-6 border border-surface-variant/60 shadow-xs space-y-4">
 <h3 className="text-sm font-bold text-primary uppercase tracking-wider flex items-center gap-2">
 <span className="material-symbols-outlined text-base">segment</span>
 <span>Nội dung theo từng phần</span>
 </h3>

 <div className="space-y-3">
 {(audioData?.sections || []).map((sec, idx) => (
 <div
 key={idx}
 onClick={() => setActiveSection(idx)}
 className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
 activeSection === idx
 ? 'bg-primary/5 border-primary shadow-xs ring-1 ring-primary/40'
 : 'bg-surface-container-low border-surface-variant/40 hover:bg-surface-container'
 }`}
 >
 <div className="flex items-center justify-between">
 <span className="text-xs font-bold text-primary">{sec.title}</span>
 <span className="text-[10px] font-bold text-on-surface-variant bg-surface px-2 py-0.5 rounded-full border border-surface-variant/50">
 {sec.timestamp}
 </span>
 </div>
 <p className="text-xs text-on-surface leading-relaxed">{sec.text}</p>
 </div>
 ))}
 </div>
 </div>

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
