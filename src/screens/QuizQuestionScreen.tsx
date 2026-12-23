import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { materialService, StoredMaterial } from '../services/MaterialService';
import { generateSourceGroundedQuiz } from '../services/DeterministicTransformer';
import { audioService } from '../services/AudioService';

export default function QuizQuestionScreen() {
 const navigate = useNavigate();
 const location = useLocation();

 const [material, setMaterial] = useState<StoredMaterial | null>(null);
 const [questions, setQuestions] = useState<Array<{
 questionId: string;
 question: string;
 options: string[];
 correctAnswer: string;
 hint?: string;
 explanation?: string;
 }>>([]);
 const [currentIndex, setCurrentIndex] = useState(0);
 const [selectedOption, setSelectedOption] = useState<string | null>(null);
 const [isChecked, setIsChecked] = useState(false);
 const [showHint, setShowHint] = useState(false);
 const [score, setScore] = useState(0);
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
 if (mat.transformations?.quiz) {
 setQuestions(mat.transformations.quiz);
 setIsLoading(false);
 } else {
 try {
 const data = await materialService.transformMaterial({
 sourceText: mat.sourceText,
 transformType: 'quiz'
 });
 const qList = data.questions || [];
 setQuestions(qList);
 mat.transformations = { ...(mat.transformations || {}), quiz: qList };
 await materialService.saveMaterial(mat);
 } catch (e) {
 const fallbackQuiz = generateSourceGroundedQuiz(mat.sourceText, mat.understanding);
 setQuestions(fallbackQuiz.questions);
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

 const currentQ = questions[currentIndex];

 const handleSelectOption = (opt: string) => {
 if (isChecked) return;
 audioService.playClickSound();
 setSelectedOption(opt);
 };

 const handleCheckAnswer = () => {
 if (!selectedOption || !currentQ) return;
 setIsChecked(true);
 const isCorrect = selectedOption.trim().toLowerCase() === currentQ.correctAnswer.trim().toLowerCase();
 if (isCorrect) {
 audioService.playSuccessSound();
 setScore((prev) => prev + 1);
 } else {
 audioService.playErrorSound();
 }
 };

 const handleNext = () => {
 if (currentIndex < questions.length - 1) {
 setCurrentIndex((prev) => prev + 1);
 setSelectedOption(null);
 setIsChecked(false);
 setShowHint(false);
 }
 };

 const handleStartFullLesson = () => {
 if (!material) return;
 const lesson = materialService.compileToLesson(material, 'quiz');
 navigate(`/lesson/${lesson.lessonId}`);
 };

 return (
 <div className="bg-surface text-on-surface min-h-full flex flex-col font-sans selection:bg-primary-container selection:text-on-primary-container pb-16">
 {/* TopAppBar */}
 <header className="bg-surface/80 backdrop-blur-md sticky top-0 w-full z-50 shadow-sm flex justify-between items-center px-4 max-w-7xl mx-auto h-16 left-0 right-0">
 <button
 onClick={() => navigate('/transformation/choice', { state: { materialId: material?.materialId } })}
 className="flex items-center gap-2 cursor-pointer active:scale-95 transition-transform p-2 rounded-full hover:bg-surface-variant/50"
 >
 <span className="material-symbols-outlined text-primary text-2xl">arrow_back</span>
 </button>
 <div className="flex items-center gap-1 text-primary">
 <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings:"'FILL' 1" }}>
 water_drop
 </span>
 <span className="font-bold text-xl tracking-tighter uppercase">RIVER Quiz</span>
 </div>
 <div className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
 {questions.length > 0 ? `${currentIndex + 1}/${questions.length}` : '0/0'}
 </div>
 </header>

 {/* Main Content */}
 <main className="flex-grow pt-4 pb-12 px-4 max-w-2xl mx-auto w-full flex flex-col justify-between">
 {isLoading ? (
 <div className="py-24 text-center space-y-3">
 <span className="material-symbols-outlined text-4xl text-primary animate-spin">
 progress_activity
 </span>
 <p className="text-xs text-on-surface-variant">Đang soạn câu hỏi trắc nghiệm từ tài liệu của bạn...</p>
 </div>
 ) : questions.length === 0 ? (
 <div className="py-20 text-center space-y-4">
 <span className="material-symbols-outlined text-4xl text-on-surface-variant">quiz</span>
 <h2 className="text-base font-bold text-on-surface">Chưa có câu hỏi trắc nghiệm</h2>
 <button
 onClick={() => navigate('/transformation/choice', { state: { materialId: material?.materialId } })}
 className="px-6 py-2.5 rounded-full bg-primary text-on-primary text-xs font-bold"
 >
 Chọn cách tiếp cận khác
 </button>
 </div>
 ) : (
 <div className="space-y-6">
 {/* Header context */}
 <div className="space-y-1">
 <div className="flex items-center gap-2 text-primary">
 <span className="material-symbols-outlined text-sm">menu_book</span>
 <span className="text-xs font-bold uppercase tracking-wider">
 {material?.subject} • {material?.title}
 </span>
 </div>
 <h2 className="text-lg font-bold text-on-surface">
 {currentQ.question}
 </h2>
 </div>

 {/* Options List */}
 <div className="space-y-3">
 {currentQ.options.map((opt, idx) => {
 const isSelected = selectedOption === opt;
 const isCorrectOption = opt.trim().toLowerCase() === currentQ.correctAnswer.trim().toLowerCase();

 let style = 'bg-surface-container-low border-surface-variant hover:border-primary/40 hover:bg-surface-container';
 if (isSelected && !isChecked) {
 style = 'bg-primary/10 border-primary shadow-xs ring-1 ring-primary';
 } else if (isChecked) {
 if (isCorrectOption) {
 style = 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-900 dark:text-emerald-300 ring-1 ring-emerald-500 font-semibold';
 } else if (isSelected && !isCorrectOption) {
 style = 'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-900 dark:text-rose-300';
 } else {
 style = 'opacity-40 border-surface-variant/40';
 }
 }

 return (
 <button
 key={idx}
 onClick={() => handleSelectOption(opt)}
 className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between text-sm ${style}`}
 >
 <span>{opt}</span>
 {isChecked && isCorrectOption && (
 <span className="material-symbols-outlined text-emerald-600 text-lg">check_circle</span>
 )}
 {isChecked && isSelected && !isCorrectOption && (
 <span className="material-symbols-outlined text-rose-500 text-lg">cancel</span>
 )}
 </button>
 );
 })}
 </div>

 {/* Hint & Explanation */}
 {currentQ.hint && !isChecked && (
 <div>
 <button
 onClick={() => setShowHint(!showHint)}
 className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer"
 >
 <span className="material-symbols-outlined text-base">help</span>
 <span>{showHint ? 'Ẩn gợi ý' : 'Xem gợi ý nhẹ nhàng'}</span>
 </button>
 {showHint && (
 <div className="mt-2 p-3 rounded-xl bg-primary-container/20 border border-primary/20 text-xs text-on-surface">
 💡 {currentQ.hint}
 </div>
 )}
 </div>
 )}

 {isChecked && currentQ.explanation && (
 <div className="p-4 rounded-2xl bg-surface-container-low border border-surface-variant/60 text-xs text-on-surface space-y-1 animate-in fade-in duration-200">
 <div className="font-bold text-primary">Giải thích:</div>
 <div className="leading-relaxed">{currentQ.explanation}</div>
 </div>
 )}

 {/* Actions */}
 <div className="pt-4 border-t border-surface-variant/30 flex flex-wrap items-center justify-between gap-3">
 {!isChecked ? (
 <button
 onClick={handleCheckAnswer}
 disabled={!selectedOption}
 className="w-full py-3.5 rounded-full bg-primary text-on-primary font-bold text-xs shadow-md hover:opacity-90 active:scale-95 transition-all disabled:opacity-40 cursor-pointer"
 >
 Kiểm tra đáp án
 </button>
 ) : currentIndex < questions.length - 1 ? (
 <button
 onClick={handleNext}
 className="w-full py-3.5 rounded-full bg-primary text-on-primary font-bold text-xs shadow-md hover:opacity-90 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5"
 >
 <span>Câu hỏi tiếp theo</span>
 <span className="material-symbols-outlined text-base">arrow_forward</span>
 </button>
 ) : (
 <div className="w-full space-y-3 text-center">
 <div className="p-3 bg-primary/10 rounded-2xl text-xs font-bold text-primary">
 🎉 Hoàn thành kiểm tra: {score}/{questions.length} câu đúng!
 </div>
 <button
 onClick={handleStartFullLesson}
 className="w-full py-3.5 rounded-full bg-primary text-on-primary font-bold text-xs shadow-md hover:opacity-90 active:scale-95 transition-all cursor-pointer"
 >
 Bắt đầu học bài học hoàn chỉnh với RIVER
 </button>
 </div>
 )}
 </div>
 </div>
 )}
 </main>
 </div>
 );
}
