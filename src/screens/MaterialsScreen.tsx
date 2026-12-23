import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router';
import { useAuth } from '../lib/AuthContext';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { googleIntegration, DriveFileItem } from '../services/GoogleIntegrationService';
import GoogleAuthModal from '../components/GoogleAuthModal';
import { lessonEngine } from '../services/LessonEngine';
import { materialService, StoredMaterial, SAMPLE_DOCUMENTS as SERVICE_SAMPLES } from '../services/MaterialService';

interface MaterialUnderstanding {
 title: string;
 subject: string;
 summary: string;
 concepts: string[];
 keyTerms: { term: string; definition: string }[];
 sections: { heading: string; keyPoints: string[] }[];
 hasMath?: boolean;
}

interface ChunkItem {
 step: number;
 title: string;
 summary: string;
 keyPoint: string;
 highlightKeywords?: string[];
 example?: string;
}

interface QuizItem {
 questionId: string;
 question: string;
 options: string[];
 correctAnswer: string;
 correctIndex?: number;
 hint: string;
 explanation: string;
}

interface VisualMathData {
 title: string;
 formula: string;
 steps: { stepNumber: number; title: string; description: string; mathExpr: string }[];
 visualModel: {
 type: string;
 total: number;
 highlightedPortion: number;
 label: string;
 };
 practicalTakeaway: string;
}

interface LiteralData {
 directMeaning: string;
 figurativeMeaning: string;
 context: string;
 concreteExamples: string[];
}

interface AudioData {
 title: string;
 estimatedSeconds: number;
 spokenScript: string;
 sections: { timestamp: string; title: string; text: string }[];
}

interface DiagramData {
 title: string;
 root: string;
 branches: { name: string; items: string[] }[];
}

interface SummaryData {
 keyTakeaways: string[];
 quickCheck: string;
 glossary: { term: string; meaning: string }[];
}

interface ChallengeData {
 scenario: string;
 mission: string;
 clues: string[];
 reflection: string;
}

const SAMPLE_DOCUMENTS = [
 {
 id: 'bio',
 subject: 'Sinh học',
 title: 'Bài 3 — Hệ tuần hoàn ở người',
 text: `Hệ tuần hoàn là mạng lưới vận chuyển quan trọng nhất của cơ thể người, bao gồm tim, mạch máu và máu. 
Tim hoạt động như một máy bơm cơ học nhịp nhàng, liên tục co bóp để đẩy máu giàu oxy từ phổi đi nuôi khắp các mô và tế bào trong cơ thể, sau đó nhận máu nghèo oxy quay về.
Có 3 loại mạch máu chính:
1. Động mạch: Thành mạch dày, đàn hồi tốt, dẫn máu giàu oxy từ tim đi đến các cơ quan với áp lực cao.
2. Tĩnh mạch: Có van một chiều để đưa máu nghèo oxy và chứa CO2 từ cơ quan trở về tim.
3. Mao mạch: Mạng lưới mạch máu siêu nhỏ với thành chỉ gồm một lớp tế bào mỏng, là nơi diễn ra sự trao đổi chất và khí trực tiếp giữa máu và các tế bào cơ thể.`
 },
 {
 id: 'math',
 subject: 'Toán',
 title: 'Phần trăm trong thực tế đời sống',
 text: `Phần trăm (%) là tỷ số biểu thị một phần trên 100 của một đại lượng nào đó.
Công thức tính giá trị phần trăm: Giá trị = Tổng số × (Tỷ lệ phần trăm / 100).
Ví dụ khi đi mua sắm:
Một chiếc balo giá gốc là 500,000đ đang có chương trình giảm giá 15%.
- Số tiền được giảm: 500,000 × (15 / 100) = 75,000đ.
- Số tiền bạn thực tế phải trả: 500,000 - 75,000 = 425,000đ.
Cách tính nhẩm nhanh 15%: Tính 10% (bỏ 1 số 0 ở cuối = 50,000đ), sau đó lấy một nửa của 10% là 5% (= 25,000đ), rồi cộng lại: 50,000 + 25,000 = 75,000đ.`
 },
 {
 id: 'lit',
 subject: 'Ngữ văn',
 title: 'Phân tích nhân vật Lão Hạc (Nam Cao)',
 text: `Truyện ngắn"Lão Hạc" của Nam Cao là tác phẩm hiện thực xuất sắc về số phận người nông dân nghèo trước Cách mạng tháng Tám.
Lão Hạc là một lão nông giàu lòng tự trọng, thương con sâu sắc và có lối sống thanh bạch. Dù lâm vào cảnh cùng quẫn, đau ốm triền miên và mất mùa, lão kiên quyết không bán đi mảnh vườn kỷ vật dành cho đứa con trai đi phu đồn điền cao su.
Hành động bán con chó Vàng – người bạn tri kỷ duy nhất – khiến lão đau đớn, ân hận xé lòng. Cuối cùng, để bảo toàn trọn vẹn mảnh vườn cho con và không muốn làm phiền hàng xóm láng giềng, Lão Hạc đã chọn cái chết đau đớn bằng bả chó. Cái chết ấy là minh chứng sáng ngời cho nhân cách cao đẹp và tình phụ tử thiêng liêng.`
 }
];

export default function MaterialsScreen() {
 const navigate = useNavigate();
 const { materialId } = useParams<{ materialId?: string }>();
 const location = useLocation();
 const { user } = useAuth();

 // Active Material & ID
 const [activeMaterialId, setActiveMaterialId] = useState<string>('');
 const [savedMaterials, setSavedMaterials] = useState<StoredMaterial[]>([]);

 // Input & Upload State
 const [sourceText, setSourceText] = useState(SERVICE_SAMPLES[0].sourceText);
 const [customTitle, setCustomTitle] = useState(SERVICE_SAMPLES[0].title);
 const [customSubject, setCustomSubject] = useState(SERVICE_SAMPLES[0].subject);
 
 // Pipeline Stage: 'input' | 'processing' | 'understood' | 'transforming' | 'view_transformation' | 'learning_mode'
 const [stage, setStage] = useState<'input' | 'processing' | 'understood' | 'transforming' | 'view_transformation' | 'learning_mode'>('input');
 const [processingProgress, setProcessingProgress] = useState(0);
 const [processingStatusText, setProcessingStatusText] = useState('Đang tiếp nhận tài liệu...');

 // Understanding Result
 const [understanding, setUnderstanding] = useState<MaterialUnderstanding | null>(null);

 // Personalization Preferences
 const [transformType, setTransformType] = useState<
 'chunk' | 'summary' | 'lesson' | 'quiz' | 'challenge' | 'diagram' | 'audio' | 'literal' | 'visualMath'
 >('chunk');
 const [chunkSize, setChunkSize] = useState<'small' | 'medium' | 'large'>('medium');
 const [readingSupport, setReadingSupport] = useState<boolean>(true);
 const [visualDensity, setVisualDensity] = useState<'calm' | 'balanced' | 'rich'>('balanced');
 const [textSize, setTextSize] = useState<'standard' | 'large'>('standard');

 // Transformation Results
 const [chunkResult, setChunkResult] = useState<ChunkItem[] | null>(null);
 const [quizResult, setQuizResult] = useState<QuizItem[] | null>(null);
 const [summaryResult, setSummaryResult] = useState<SummaryData | null>(null);
 const [literalResult, setLiteralResult] = useState<LiteralData | null>(null);
 const [visualMathResult, setVisualMathResult] = useState<VisualMathData | null>(null);
 const [audioResult, setAudioResult] = useState<AudioData | null>(null);
 const [diagramResult, setDiagramResult] = useState<DiagramData | null>(null);
 const [challengeResult, setChallengeResult] = useState<ChallengeData | null>(null);

 // Interactive Quiz State inside transformation
 const [quizAnswers, setQuizAnswers] = useState<{ [qId: string]: string }>({});
 const [quizChecked, setQuizChecked] = useState<{ [qId: string]: boolean }>({});
 const [quizHintsVisible, setQuizHintsVisible] = useState<{ [qId: string]: boolean }>({});

 // Audio Playback with Web Speech API
 const [isPlayingAudio, setIsPlayingAudio] = useState(false);
 const [audioProgressPercent, setAudioProgressPercent] = useState(0);
 const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

 // In-context AI Tutor Q&A
 const [tutorQuestion, setTutorQuestion] = useState('');
 const [tutorChat, setTutorChat] = useState<{ sender: 'user' | 'ai'; text: string }[]>([]);
 const [isAskingTutor, setIsAskingTutor] = useState(false);

 // Google Workspace Integration State
 const [isDriveModalOpen, setIsDriveModalOpen] = useState(false);
 const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
 const [driveFiles, setDriveFiles] = useState<DriveFileItem[]>([]);
 const [isLoadingDrive, setIsLoadingDrive] = useState(false);
 const [exportingDoc, setExportingDoc] = useState(false);
 const [exportedDocUrl, setExportedDocUrl] = useState<string | null>(null);

 // Post-completion & Feedback
 const [feedbackSaved, setFeedbackSaved] = useState(false);
 const [selectedFeedbackOption, setSelectedFeedbackOption] = useState('');

 // Initial Material Loading
 useEffect(() => {
 const init = async () => {
 const targetId = materialId || (location.state as any)?.materialId;
 let mat: StoredMaterial | null = null;
 if (targetId) {
 mat = await materialService.getMaterial(targetId);
 }
 if (!mat) {
 mat = materialService.getCurrentMaterial();
 }

 if (mat) {
 setActiveMaterialId(mat.materialId);
 setSourceText(mat.sourceText);
 setCustomTitle(mat.title);
 setCustomSubject(mat.subject);
 if (mat.understanding) {
 setUnderstanding(mat.understanding);
 setStage('understood');
 }
 if (mat.transformations) {
 if (mat.transformations.chunk) setChunkResult(mat.transformations.chunk);
 if (mat.transformations.quiz) setQuizResult(mat.transformations.quiz);
 if (mat.transformations.summary) setSummaryResult(mat.transformations.summary);
 if (mat.transformations.literal) setLiteralResult(mat.transformations.literal);
 if (mat.transformations.visualMath) setVisualMathResult(mat.transformations.visualMath);
 if (mat.transformations.audio) setAudioResult(mat.transformations.audio);
 if (mat.transformations.diagram) setDiagramResult(mat.transformations.diagram);
 if (mat.transformations.challenge) setChallengeResult(mat.transformations.challenge);
 }
 }

 const all = await materialService.getAllMaterials(user?.uid);
 setSavedMaterials(all);
 };

 init();
 }, [materialId, location.state, user]);

 // Handle Process Document
 const handleProcessDocument = async () => {
 if (!sourceText.trim()) return;
 setStage('processing');
 setProcessingProgress(20);
 setProcessingStatusText('Đang đọc tài liệu…');

 try {
 const progressTimer1 = setTimeout(() => {
 setProcessingProgress(60);
 setProcessingStatusText('Đang phân tích cấu trúc & khái niệm chính…');
 }, 500);

 const understandingData = await materialService.understandMaterial(sourceText);

 clearTimeout(progressTimer1);
 setProcessingProgress(90);
 setProcessingStatusText('Chuẩn bị các cách biểu diễn bài học…');

 setUnderstanding(understandingData);
 if (understandingData.title && (!customTitle || customTitle === SERVICE_SAMPLES[0].title)) {
 setCustomTitle(understandingData.title);
 }
 if (understandingData.subject) {
 setCustomSubject(understandingData.subject);
 }

 // Create or update canonical stored material
 const mat = materialService.createMaterial(
 sourceText,
 customTitle || understandingData.title,
 customSubject || understandingData.subject,
 user?.uid
 );
 mat.understanding = understandingData;
 await materialService.saveMaterial(mat);
 setActiveMaterialId(mat.materialId);

 setTimeout(() => {
 setProcessingProgress(100);
 setStage('understood');
 }, 400);
 } catch (e: any) {
 console.error(e);
 // Fallback understanding
 const fallbackUnderstanding = {
 title: customTitle || 'Tài liệu học tập',
 subject: customSubject || 'Kiến thức chung',
 summary: sourceText.slice(0, 150) + '...',
 concepts: ['Khái niệm cốt lõi', 'Ứng dụng thực tế'],
 keyTerms: [{ term: 'Thuật ngữ chính', definition: 'Nội dung trích xuất từ tài liệu' }],
 sections: [{ heading: 'Phần chính', keyPoints: [sourceText.slice(0, 100)] }],
 hasMath: /[\d%+=×÷\-]/.test(sourceText)
 };
 setUnderstanding(fallbackUnderstanding);
 setStage('understood');
 }
 };

 // Handle Transform Document
 const handleTransform = async (targetType = transformType) => {
 setTransformType(targetType);
 setStage('transforming');

 try {
 const data = await materialService.transformMaterial({
 sourceText,
 transformType: targetType,
 preferences: {
 chunkSize,
 readingSupport,
 visualDensity,
 ageRange: '13-15'
 }
 });

 if (targetType === 'chunk') setChunkResult(data.chunks || []);
 else if (targetType === 'quiz') setQuizResult(data.questions || []);
 else if (targetType === 'summary') setSummaryResult(data);
 else if (targetType === 'literal') setLiteralResult(data);
 else if (targetType === 'visualMath') setVisualMathResult(data);
 else if (targetType === 'audio') setAudioResult(data);
 else if (targetType === 'diagram') setDiagramResult(data);
 else if (targetType === 'challenge') setChallengeResult(data);

 // Save transformation to active material
 const currentMat = await materialService.getMaterial(activeMaterialId);
 if (currentMat) {
 currentMat.transformations = {
 ...(currentMat.transformations || {}),
 [targetType]: targetType === 'chunk' ? (data.chunks || []) : targetType === 'quiz' ? (data.questions || []) : data
 };
 await materialService.saveMaterial(currentMat);
 }

 setStage('view_transformation');
 } catch (e) {
 console.error(e);
 setStage('view_transformation');
 }
 };

 // Audio Playback Implementation
 const handleToggleAudio = () => {
 if (!('speechSynthesis' in window)) {
 alert('Trình duyệt chưa hỗ trợ phát âm thanh trực tiếp.');
 return;
 }

 if (isPlayingAudio) {
 window.speechSynthesis.cancel();
 setIsPlayingAudio(false);
 } else {
 const textToRead = audioResult?.spokenScript || sourceText.slice(0, 300);
 const utter = new SpeechSynthesisUtterance(textToRead);
 utter.lang = 'vi-VN';
 utter.rate = 0.95;
 utter.pitch = 1.0;

 utter.onstart = () => {
 setIsPlayingAudio(true);
 setAudioProgressPercent(10);
 };

 utter.onend = () => {
 setIsPlayingAudio(false);
 setAudioProgressPercent(100);
 };

 utter.onerror = () => {
 setIsPlayingAudio(false);
 };

 speechUtteranceRef.current = utter;
 window.speechSynthesis.speak(utter);
 }
 };

 useEffect(() => {
 return () => {
 if ('speechSynthesis' in window) {
 window.speechSynthesis.cancel();
 }
 };
 }, []);

 // AI Tutor Ask
 const handleAskTutor = async () => {
 if (!tutorQuestion.trim()) return;
 const q = tutorQuestion;
 setTutorQuestion('');
 setTutorChat(prev => [...prev, { sender: 'user', text: q }]);
 setIsAskingTutor(true);

 try {
 const res = await fetch('/api/tutor/ask', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({
 question: q,
 sourceText,
 context: `Đang xem chế độ ${transformType}`
 })
 });

 if (res.ok) {
 const data = await res.json();
 setTutorChat(prev => [...prev, { sender: 'ai', text: data.answer }]);
 } else {
 setTutorChat(prev => [
 ...prev,
 { sender: 'ai', text: 'Dựa vào tài liệu nguồn, bạn có thể chú ý các điểm cốt lõi ở phần tóm tắt để hiểu rõ hơn.' }
 ]);
 }
 } catch (e) {
 setTutorChat(prev => [
 ...prev,
 { sender: 'ai', text: 'Mình đã nhận câu hỏi và luôn sẵn sàng đồng hành cùng bạn khám phá tài liệu này.' }
 ]);
 } finally {
 setIsAskingTutor(false);
 }
 };

 // Handle Google Drive Import
 const handleOpenDriveModal = async () => {
 const wsState = googleIntegration.getState();
 if (!wsState.drive.connected) {
 setIsAuthModalOpen(true);
 return;
 }
 setIsDriveModalOpen(true);
 setIsLoadingDrive(true);
 try {
 const files = await googleIntegration.listDriveStudyFiles();
 setDriveFiles(files);
 } finally {
 setIsLoadingDrive(false);
 }
 };

 const handleSelectDriveFile = (file: DriveFileItem) => {
 setSourceText(file.contentPreview);
 setCustomTitle(file.name.replace(/\.(gdoc|pdf|docx|txt)$/i, ''));
 if (/sinh|tuần hoàn|tế bào/i.test(file.name)) setCustomSubject('Sinh học');
 else if (/toán|chiết khấu|phần trăm/i.test(file.name)) setCustomSubject('Toán');
 else if (/văn|lão hạc/i.test(file.name)) setCustomSubject('Ngữ văn');
 else if (/thuật toán|lập trình/i.test(file.name)) setCustomSubject('Lập trình');
 else setCustomSubject('Kiến thức chung');

 setIsDriveModalOpen(false);
 };

 // Handle Export to Google Docs
 const handleExportToGoogleDocs = async () => {
 setExportingDoc(true);
 try {
 const wsState = googleIntegration.getState();
 if (!wsState.docs.connected) {
 await googleIntegration.connectService('docs');
 }

 const res = await googleIntegration.exportToGoogleDocs({
 title: customTitle,
 subject: customSubject,
 summary: understanding?.summary || sourceText.slice(0, 150),
 sections: understanding?.sections || [{ heading: 'Nội dung cốt lõi', keyPoints: [sourceText.slice(0, 120)] }],
 keyTerms: understanding?.keyTerms,
 transformType,
 });

 setExportedDocUrl(res.docUrl);
 } catch (err) {
 console.error('Export doc error:', err);
 } finally {
 setExportingDoc(false);
 }
 };

 const handleStartCustomLesson = () => {
 const compiled = lessonEngine.compileMaterialToDeepLesson({
 materialId: activeMaterialId || `custom_${Date.now()}`,
 title: customTitle || understanding?.title || 'Tài liệu tự chọn',
 subject: customSubject || understanding?.subject || 'Tổng hợp',
 summary: understanding?.summary || sourceText.slice(0, 150),
 chunks: (chunkResult && chunkResult.length > 0) ? chunkResult.map(c => ({
 title: c.title,
 content: c.summary,
 keyPoint: c.keyPoint
 })) : [{
 title: 'Tóm tắt chính',
 content: sourceText,
 keyPoint: 'Nội dung tài liệu'
 }],
 quizItems: (quizResult && quizResult.length > 0) ? quizResult.map(q => ({
 question: q.question,
 options: q.options,
 answer: q.correctAnswer,
 explanation: q.explanation
 })) : []
 });

 navigate(`/lesson/${compiled.lessonId}`);
 };

 // Complete & Feedback
 const handleSaveFeedback = async (option: string) => {
 setSelectedFeedbackOption(option);
 setFeedbackSaved(true);

 if (user) {
 try {
 await addDoc(collection(db, 'learningSessions'), {
 userId: user.uid,
 materialTitle: customTitle,
 subject: customSubject,
 transformType,
 completedAt: serverTimestamp(),
 feedback: option
 });
 await addDoc(collection(db, 'rewardEvents'), {
 userId: user.uid,
 amount: 3,
 type: 'material_learning_completion',
 createdAt: serverTimestamp()
 });
 } catch (err) {
 console.error(err);
 }
 }
 };

 return (
 <div
 className={`bg-background text-on-background min-h-full flex flex-col font-body-md antialiased pb-[90px] pt-[72px] ${
 textSize === 'large' ? 'text-lg leading-relaxed' : ''
 }`}
 >
 {/* Top App Bar */}
 <header className="sticky top-0 w-full z-50 bg-background/85 backdrop-blur-xl flex justify-between items-center px-gutter py-sm max-w-7xl mx-auto h-[72px] border-b border-surface-variant/30">
 <button
 onClick={() => {
 if (stage === 'view_transformation') setStage('understood');
 else if (stage === 'understood') setStage('input');
 else navigate('/home');
 }}
 className="text-on-surface-variant hover:text-primary p-2 transition-colors flex items-center gap-1 font-label-md"
 >
 <span className="material-symbols-outlined text-[24px]">
 {stage === 'input' ? 'arrow_back' : 'chevron_left'}
 </span>
 <span className="hidden">
 {stage === 'input' ? 'Trang chủ' : 'Quay lại'}
 </span>
 </button>

 <div className="text-center">
 <h1 className="font-display-lg-mobile font-bold text-primary tracking-tight">
 Xưởng tài liệu
 </h1>
 <p className="text-[11px] text-on-surface-variant hidden">
 Đưa bài học của bạn vào • RIVER tự động thấu hiểu & chuyển đổi
 </p>
 </div>

 <div className="flex items-center gap-2">
 <button
 onClick={() => setTextSize(s => (s === 'standard' ? 'large' : 'standard'))}
 className={`p-2 rounded-xl text-xs font-bold transition-all ${
 textSize === 'large'
 ? 'bg-primary-container text-on-primary-container'
 : 'text-on-surface-variant hover:bg-surface-variant'
 }`}
 title="Chuyển cỡ chữ"
 >
 A<span className="text-base">A</span>
 </button>
 </div>
 </header>

 {/* MAIN CONTAINER */}
 <main className="flex-1 max-w-4xl mx-auto w-full px-gutter py-lg">
 {/* ========================================================================= */}
 {/* STAGE 1: INPUT DOCUMENT */}
 {/* ========================================================================= */}
 {stage === 'input' && (
 <div className="space-y-lg">
 {/* Friendly Invitation Card */}
 <div className="bg-gradient-to-br from-primary-container/25 via-surface-container-low to-secondary-container/20 rounded-3xl p-lg border border-primary/15 shadow-sm space-y-md">
 <div className="flex items-center gap-3">
 <div className="w-12 h-12 rounded-2xl bg-primary text-on-primary flex items-center justify-center shadow-sm">
 <span className="material-symbols-outlined text-2xl">auto_stories</span>
 </div>
 <div>
 <h2 className="font-headline-md text-on-surface">
 Đưa tài liệu bạn đang học vào đây
 </h2>
 <p className="text-xs text-on-surface-variant">
 RIVER sẽ giữ nguyên nội dung gốc và mở ra nhiều cách học phù hợp với nhịp của bạn.
 </p>
 </div>
 </div>

 {/* Source Input Choice Bar */}
 <div className="flex flex-wrap items-center justify-between gap-2 p-1.5 bg-surface-container-low rounded-2xl border border-surface-variant/70">
 <div className="flex items-center gap-1">
 <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-primary text-on-primary shadow-xs flex items-center gap-1.5">
 <span className="material-symbols-outlined text-[16px]">edit_note</span>
 Dán văn bản
 </span>
 <button
 onClick={handleOpenDriveModal}
 className="text-xs font-medium px-3 py-1.5 rounded-xl text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all flex items-center gap-1.5"
 >
 <span className="material-symbols-outlined text-[16px] text-amber-500">cloud_download</span>
 Nhập từ Google Drive
 </button>
 </div>
 <span className="text-[11px] text-on-surface-variant px-2">
 Tài liệu gốc luôn được bảo toàn
 </span>
 </div>

 {/* Saved & Sample Materials */}
 <div>
 <div className="text-xs font-label-md text-on-surface-variant mb-2">
 Chọn từ kho tài liệu đã lưu hoặc bài học mẫu:
 </div>
 <div className="flex flex-wrap gap-2">
 {(savedMaterials.length > 0 ? savedMaterials : SERVICE_SAMPLES).map((mat) => (
 <button
 key={mat.materialId}
 onClick={() => {
 setActiveMaterialId(mat.materialId);
 setSourceText(mat.sourceText);
 setCustomTitle(mat.title);
 setCustomSubject(mat.subject);
 if (mat.understanding) {
 setUnderstanding(mat.understanding);
 }
 }}
 className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
 activeMaterialId === mat.materialId || customTitle === mat.title
 ? 'bg-primary text-on-primary border-primary font-semibold shadow-sm'
 : 'bg-surface border-surface-variant text-on-surface hover:bg-surface-container'
 }`}
 >
 {mat.title}
 </button>
 ))}
 </div>
 </div>

 {/* Text Input Area */}
 <div className="space-y-md pt-2">
 <div className="grid grid-cols-1 gap-md">
 <div>
 <label className="block text-xs font-label-md text-on-surface-variant mb-1">
 Tên bài học
 </label>
 <input
 type="text"
 value={customTitle}
 onChange={e => setCustomTitle(e.target.value)}
 placeholder="VD: Bài 3 — Hệ tuần hoàn"
 className="w-full px-4 py-2.5 rounded-xl bg-surface border border-surface-variant focus:outline-none focus:border-primary font-body-md text-on-surface"
 />
 </div>
 <div>
 <label className="block text-xs font-label-md text-on-surface-variant mb-1">
 Môn học
 </label>
 <input
 type="text"
 value={customSubject}
 onChange={e => setCustomSubject(e.target.value)}
 placeholder="VD: Sinh học, Toán, Ngữ văn..."
 className="w-full px-4 py-2.5 rounded-xl bg-surface border border-surface-variant focus:outline-none focus:border-primary font-body-md text-on-surface"
 />
 </div>
 </div>

 <div>
 <label className="block text-xs font-label-md text-on-surface-variant mb-1">
 Nội dung bài học hoặc đoạn văn bản cần hiểu
 </label>
 <textarea
 rows={8}
 value={sourceText}
 onChange={e => setSourceText(e.target.value)}
 placeholder="Dán đoạn văn trong sách giáo khoa, ghi chú hoặc đề bài vào đây..."
 className="w-full p-4 rounded-2xl bg-surface border border-surface-variant focus:outline-none focus:border-primary font-body-md text-on-surface leading-relaxed"
 />
 </div>
 </div>

 {/* Main Submit Button */}
 <button
 onClick={handleProcessDocument}
 disabled={!sourceText.trim()}
 className="w-full py-4 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-md hover:opacity-90 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
 >
 <span>Thấu hiểu & Cấu trúc bài học</span>
 <span className="material-symbols-outlined text-[20px]">psychology</span>
 </button>
 </div>
 </div>
 )}

 {/* ========================================================================= */}
 {/* STAGE 2: PROCESSING ANIMATION */}
 {/* ========================================================================= */}
 {stage === 'processing' && (
 <div className="flex flex-col items-center justify-center py-20 text-center space-y-6 max-w-md mx-auto">
 <div className="relative w-20 h-20 flex items-center justify-center">
 <div className="absolute inset-0 rounded-full border-4 border-primary-container border-t-primary animate-spin"></div>
 <span className="material-symbols-outlined text-primary text-3xl">auto_stories</span>
 </div>

 <div className="space-y-2 w-full">
 <h2 className="font-headline-lg text-primary">{processingStatusText}</h2>
 <p className="text-xs text-on-surface-variant">
 RIVER phân tích cấu trúc, nhận diện khái niệm và công thức để đảm bảo độ chính xác của tài liệu nguồn.
 </p>
 <div className="w-full bg-surface-variant h-2 rounded-full overflow-hidden mt-4">
 <div
 className="bg-primary h-full transition-all duration-300 rounded-full"
 style={{ width: `${processingProgress}%` }}
 ></div>
 </div>
 </div>
 </div>
 )}

 {/* ========================================================================= */}
 {/* STAGE 3: UNDERSTANDING & TRANSFORMATION CHOICES */}
 {/* ========================================================================= */}
 {stage === 'understood' && understanding && (
 <div className="space-y-lg">
 {/* Extracted Overview Card */}
 <div className="bg-surface-container-low rounded-3xl p-lg border border-surface-variant space-y-md">
 <div className="flex flex-wrap items-center justify-between gap-2 border-b border-surface-variant/40 pb-md">
 <div>
 <span className="px-3 py-1 bg-primary-container text-on-primary-container rounded-full text-xs font-bold uppercase tracking-wider">
 {understanding.subject}
 </span>
 <h2 className="font-headline-lg text-on-surface mt-2">{understanding.title}</h2>
 </div>
 <button
 onClick={() => setStage('input')}
 className="text-xs font-label-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1"
 >
 <span className="material-symbols-outlined text-[16px]">edit</span>
 Đổi tài liệu
 </button>
 </div>

 {/* Summary */}
 <p className="font-body-lg text-on-surface leading-relaxed">
 {understanding.summary}
 </p>

 {/* Core Concepts & Key Terms */}
 <div className="grid grid-cols-1 gap-md pt-2">
 <div className="bg-surface p-md rounded-2xl border border-surface-variant/60">
 <h4 className="font-label-md text-xs text-primary uppercase font-bold tracking-wider mb-2 flex items-center gap-1.5">
 <span className="material-symbols-outlined text-[16px]">category</span>
 Khái niệm cốt lõi
 </h4>
 <ul className="space-y-1 text-sm text-on-surface">
 {understanding.concepts.map((c, i) => (
 <li key={i} className="flex items-start gap-2">
 <span className="text-primary font-bold">•</span>
 <span>{c}</span>
 </li>
 ))}
 </ul>
 </div>

 <div className="bg-surface p-md rounded-2xl border border-surface-variant/60">
 <h4 className="font-label-md text-xs text-primary uppercase font-bold tracking-wider mb-2 flex items-center gap-1.5">
 <span className="material-symbols-outlined text-[16px]">menu_book</span>
 Thuật ngữ trích xuất
 </h4>
 <div className="space-y-1.5 text-xs text-on-surface">
 {understanding.keyTerms.map((kt, i) => (
 <div key={i}>
 <span className="font-semibold text-on-surface">{kt.term}:</span>{' '}
 <span className="text-on-surface-variant">{kt.definition}</span>
 </div>
 ))}
 </div>
 </div>
 </div>
 </div>

 {/* Personalization & Neurodivergent Adaptations */}
 <div className="bg-surface-container-low rounded-3xl p-lg border border-surface-variant space-y-md">
 <div className="flex items-center justify-between">
 <h3 className="font-headline-md text-on-surface flex items-center gap-2">
 <span className="material-symbols-outlined text-primary">tune</span>
 <span>Tùy biến phong cách tiếp nhận</span>
 </h3>
 <span className="text-xs text-on-surface-variant">Không phán xét • Phù hợp với bạn</span>
 </div>

 <div className="grid grid-cols-1 gap-md pt-2">
 {/* Visual Density */}
 <div className="space-y-1.5">
 <label className="block text-xs font-label-md text-on-surface-variant">
 Mức độ hiển thị
 </label>
 <div className="flex rounded-xl bg-surface p-1 border border-surface-variant">
 {(['calm', 'balanced', 'rich'] as const).map(d => (
 <button
 key={d}
 onClick={() => setVisualDensity(d)}
 className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all ${
 visualDensity === d
 ? 'bg-primary text-on-primary font-semibold shadow-xs'
 : 'text-on-surface-variant hover:text-on-surface'
 }`}
 >
 {d === 'calm' ? 'Tĩnh lặng' : d === 'balanced' ? 'Cân bằng' : 'Đầy đủ'}
 </button>
 ))}
 </div>
 </div>

 {/* Chunk Size */}
 <div className="space-y-1.5">
 <label className="block text-xs font-label-md text-on-surface-variant">
 Kích thước phân đoạn
 </label>
 <div className="flex rounded-xl bg-surface p-1 border border-surface-variant">
 {(['small', 'medium', 'large'] as const).map(cs => (
 <button
 key={cs}
 onClick={() => setChunkSize(cs)}
 className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all ${
 chunkSize === cs
 ? 'bg-primary text-on-primary font-semibold shadow-xs'
 : 'text-on-surface-variant hover:text-on-surface'
 }`}
 >
 {cs === 'small' ? 'Từng ý nhỏ' : cs === 'medium' ? 'Vừa phải' : 'Toàn bộ'}
 </button>
 ))}
 </div>
 </div>

 {/* Reading Support */}
 <div className="space-y-1.5">
 <label className="block text-xs font-label-md text-on-surface-variant">
 Hỗ trợ đọc (Tập trung từ khóa)
 </label>
 <button
 onClick={() => setReadingSupport(!readingSupport)}
 className={`w-full py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-between transition-all ${
 readingSupport
 ? 'bg-primary-container/30 border-primary text-primary font-semibold'
 : 'bg-surface border-surface-variant text-on-surface-variant'
 }`}
 >
 <span>Làm nổi bật từ khóa</span>
 <span className="material-symbols-outlined text-[18px]">
 {readingSupport ? 'check_circle' : 'circle'}
 </span>
 </button>
 </div>
 </div>
 </div>

 {/* 9 Representation Choices */}
 <div className="space-y-md">
 <div className="flex items-center justify-between">
 <h3 className="font-headline-md text-on-surface">
 Chọn cách bạn muốn học bài này
 </h3>
 <span className="text-xs text-on-surface-variant">
 Cùng 1 tài liệu • Chuyển đổi linh hoạt
 </span>
 </div>

 <div className="grid grid-cols-1 gap-md">
 {[
 {
 id: 'chunk',
 title: '1. Chia nhỏ kiến thức',
 desc: 'Tách bài thành các mẩu ngắn, dễ thở, có điểm cốt lõi và ví dụ.',
 icon: 'auto_awesome_motion',
 color: 'text-primary'
 },
 {
 id: 'quiz',
 title: '2. Thử sức với Quiz',
 desc: 'Câu hỏi trắc nghiệm tự kiểm tra nhẹ nhàng, có gợi ý từng bước.',
 icon: 'quiz',
 color: 'text-secondary'
 },
 {
 id: 'literal',
 title: '3. Giải thích trực tiếp',
 desc: 'Tách bạch nghĩa đen, nghĩa bóng và bối cảnh thực tế.',
 icon: 'visibility',
 color: 'text-tertiary'
 },
 {
 id: 'visualMath',
 title: '4. Toán trực quan',
 desc: 'Mô hình hóa số liệu bằng thanh tỷ lệ, bước tính nhẩm rõ ràng.',
 icon: 'calculate',
 color: 'text-primary'
 },
 {
 id: 'audio',
 title: '5. Phiên bản nghe',
 desc: 'Kịch bản đọc tự nhiên và phát âm thanh đọc kèm văn bản.',
 icon: 'headphones',
 color: 'text-secondary'
 },
 {
 id: 'diagram',
 title: '6. Sơ đồ tư duy',
 desc: 'Cấu trúc cây phân nhánh trực quan, kết nối các ý trong bài.',
 icon: 'account_tree',
 color: 'text-tertiary'
 },
 {
 id: 'summary',
 title: '7. Tóm tắt cốt lõi',
 desc: 'Những điểm mấu chốt nhất cần nhớ và từ điển thuật ngữ nhanh.',
 icon: 'summarize',
 color: 'text-primary'
 },
 {
 id: 'challenge',
 title: '8. Tình huống thực tế',
 desc: 'Áp dụng kiến thức vào một thử thách đời sống thú vị.',
 icon: 'flag',
 color: 'text-secondary'
 },
 {
 id: 'lesson',
 title: '9. Bài học tương tác đầy đủ',
 desc: 'Học tuần tự: Giới thiệu → Giải thích → Ví dụ → Câu hỏi.',
 icon: 'school',
 color: 'text-tertiary'
 }
 ].map(opt => (
 <button
 key={opt.id}
 onClick={() => handleTransform(opt.id as any)}
 className="bg-surface-container-low p-md rounded-2xl border border-surface-variant hover:border-primary hover:shadow-ambient hover:-translate-y-0.5 text-left transition-all duration-200 flex flex-col justify-between group"
 >
 <div>
 <div className="flex items-center justify-between mb-2">
 <span className={`material-symbols-outlined text-2xl ${opt.color}`}>
 {opt.icon}
 </span>
 <span className="material-symbols-outlined text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity text-[18px]">
 arrow_forward
 </span>
 </div>
 <h4 className="font-headline-md text-base text-on-surface mb-1">
 {opt.title}
 </h4>
 <p className="text-xs text-on-surface-variant leading-relaxed">
 {opt.desc}
 </p>
 </div>
 </button>
 ))}
 </div>
 </div>
 </div>
 )}

 {/* ========================================================================= */}
 {/* STAGE 4: VIEW TRANSFORMATION RESULT (ACTIVE LEARNING) */}
 {/* ========================================================================= */}
 {stage === 'view_transformation' && (
 <div className="space-y-lg">
 {/* Top Switcher Bar */}
 <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-container-low p-md rounded-2xl border border-surface-variant">
 <div>
 <span className="text-xs font-semibold text-primary uppercase tracking-wider">
 {customSubject} • {customTitle}
 </span>
 <h3 className="font-headline-md text-on-surface capitalize">
 Chế độ:{' '}
 {transformType === 'chunk'
 ? 'Chia nhỏ kiến thức'
 : transformType === 'quiz'
 ? 'Câu hỏi trắc nghiệm'
 : transformType === 'literal'
 ? 'Giải thích trực tiếp'
 : transformType === 'visualMath'
 ? 'Toán trực quan'
 : transformType === 'audio'
 ? 'Phiên bản nghe'
 : transformType === 'diagram'
 ? 'Sơ đồ tư duy'
 : transformType === 'challenge'
 ? 'Tình huống thực tế'
 : 'Tóm tắt cốt lõi'}
 </h3>
 </div>

 {/* Quick Switch Buttons & Google Docs Export */}
 <div className="flex flex-wrap items-center gap-1.5">
 {[
 { id: 'chunk', label: 'Chia nhỏ' },
 { id: 'quiz', label: 'Quiz' },
 { id: 'visualMath', label: 'Toán' },
 { id: 'audio', label: 'Nghe' },
 { id: 'literal', label: 'Trực tiếp' },
 { id: 'diagram', label: 'Sơ đồ' }
 ].map(tab => (
 <button
 key={tab.id}
 onClick={() => handleTransform(tab.id as any)}
 className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
 transformType === tab.id
 ? 'bg-primary text-on-primary font-semibold shadow-xs'
 : 'bg-surface border border-surface-variant/60 text-on-surface hover:bg-surface-container'
 }`}
 >
 {tab.label}
 </button>
 ))}

 {/* Export to Google Docs */}
 <button
 onClick={handleExportToGoogleDocs}
 disabled={exportingDoc}
 className="px-3 py-1.5 rounded-xl text-xs font-medium bg-surface border border-blue-500/30 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 transition-all flex items-center gap-1 shadow-xs"
 title="Lưu bản tóm tắt và câu hỏi vào Google Docs"
 >
 <span className="material-symbols-outlined text-[16px] text-blue-500">description</span>
 <span>{exportingDoc ? 'Đang lưu...' : exportedDocUrl ? 'Mở trong Docs' : 'Lưu thành Google Doc'}</span>
 </button>

 <button
 onClick={handleStartCustomLesson}
 className="px-3 py-1.5 rounded-xl text-xs font-bold bg-primary text-on-primary hover:bg-primary/90 transition-all flex items-center gap-1 shadow-xs cursor-pointer"
 title="Bắt đầu bài học tự chọn dựa trên tài liệu này"
 >
 <span className="material-symbols-outlined text-[16px]">school</span>
 <span>Học ngay bài này</span>
 </button>
 </div>
 </div>

 {exportedDocUrl && (
 <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center justify-between text-xs text-on-surface">
 <div className="flex items-center gap-2">
 <span className="material-symbols-outlined text-blue-500 text-lg">check_circle</span>
 <span>Bài học đã được tạo thành tài liệu Google Doc thành công!</span>
 </div>
 <a
 href={exportedDocUrl}
 target="_blank"
 rel="noopener noreferrer"
 className="font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
 >
 <span>Mở xem ngay</span>
 <span className="material-symbols-outlined text-sm">open_in_new</span>
 </a>
 </div>
 )}

 {/* --- 1. CHUNK VIEW --- */}
 {transformType === 'chunk' && chunkResult && (
 <div className="space-y-md">
 {chunkResult.map((c, i) => (
 <div
 key={i}
 className="bg-surface-container-low rounded-2xl p-lg border border-surface-variant space-y-sm shadow-ambient"
 >
 <div className="flex items-center gap-2">
 <span className="w-6 h-6 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center">
 {c.step || i + 1}
 </span>
 <h4 className="font-headline-md text-primary">{c.title}</h4>
 </div>

 <p className="font-body-lg text-on-surface leading-relaxed">
 {c.summary}
 </p>

 <div className="bg-primary-container/20 p-3.5 rounded-xl border border-primary/15 flex items-start gap-2.5 text-xs text-on-surface">
 <span className="material-symbols-outlined text-primary text-[18px] shrink-0">
 lightbulb
 </span>
 <div>
 <span className="font-bold text-primary">Điểm cốt lõi:</span> {c.keyPoint}
 </div>
 </div>

 {c.example && (
 <div className="bg-surface p-3 rounded-xl border border-surface-variant/60 text-xs text-on-surface-variant">
 <span className="font-semibold text-on-surface">Ví dụ:</span> {c.example}
 </div>
 )}
 </div>
 ))}
 </div>
 )}

 {/* --- 2. QUIZ VIEW --- */}
 {transformType === 'quiz' && quizResult && (
 <div className="space-y-md">
 {quizResult.map((q, idx) => {
 const sel = quizAnswers[q.questionId || idx];
 const isChecked = quizChecked[q.questionId || idx];
 const isCorrect = sel === q.correctAnswer;
 const showHint = quizHintsVisible[q.questionId || idx];

 return (
 <div
 key={idx}
 className="bg-surface-container-low rounded-2xl p-lg border border-surface-variant space-y-md shadow-ambient"
 >
 <div className="flex items-center justify-between">
 <span className="text-xs font-bold text-primary bg-primary-container/20 px-2.5 py-1 rounded-full">
 Câu {idx + 1}
 </span>
 <button
 onClick={() =>
 setQuizHintsVisible(prev => ({
 ...prev,
 [q.questionId || idx]: !showHint
 }))
 }
 className="text-xs text-primary font-medium hover:underline flex items-center gap-1"
 >
 <span className="material-symbols-outlined text-[16px]">help</span>
 {showHint ? 'Ẩn gợi ý' : 'Gợi ý nhé?'}
 </button>
 </div>

 <h4 className="font-body-lg font-semibold text-on-surface">{q.question}</h4>

 {/* Options */}
 <div className="grid grid-cols-1 gap-sm">
 {q.options.map((opt, oIdx) => {
 const isOptionSelected = sel === opt;
 return (
 <button
 key={oIdx}
 onClick={() => {
 setQuizAnswers(prev => ({ ...prev, [q.questionId || idx]: opt }));
 setQuizChecked(prev => ({
 ...prev,
 [q.questionId || idx]: false
 }));
 }}
 className={`p-3.5 rounded-xl border text-left text-sm font-medium transition-all flex items-center justify-between ${
 isOptionSelected
 ? 'bg-primary-container border-primary text-on-primary-container font-semibold shadow-xs'
 : 'bg-surface border-surface-variant text-on-surface hover:bg-surface-container'
 }`}
 >
 <span>
 {String.fromCharCode(65 + oIdx)}. {opt}
 </span>
 {isOptionSelected && (
 <span className="material-symbols-outlined text-primary text-[18px]">
 check_circle
 </span>
 )}
 </button>
 );
 })}
 </div>

 {/* Hint section */}
 {showHint && (
 <div className="bg-primary/5 p-3 rounded-xl border border-primary/15 text-xs text-on-surface-variant flex items-start gap-2">
 <span className="material-symbols-outlined text-primary text-[16px] shrink-0">
 info
 </span>
 <span>{q.hint}</span>
 </div>
 )}

 {/* Check Button */}
 {!isChecked ? (
 <button
 onClick={() => {
 if (sel) {
 setQuizChecked(prev => ({ ...prev, [q.questionId || idx]: true }));
 }
 }}
 disabled={!sel}
 className="px-6 py-2.5 rounded-full bg-primary text-on-primary text-xs font-label-md shadow-xs hover:opacity-90 active:scale-95 disabled:opacity-40 transition-all"
 >
 Kiểm tra câu này
 </button>
 ) : (
 <div
 className={`p-4 rounded-xl text-xs space-y-1.5 ${
 isCorrect
 ? 'bg-primary/10 border border-primary/30 text-primary font-medium'
 : 'bg-surface-container-high border border-surface-variant text-on-surface'
 }`}
 >
 <div className="font-bold flex items-center gap-1.5">
 <span className="material-symbols-outlined text-[18px]">
 {isCorrect ? 'check_circle' : 'lightbulb'}
 </span>
 <span>{isCorrect ? 'Chính xác!' : 'Cùng xem giải thích nhé:'}</span>
 </div>
 <p className="text-on-surface-variant leading-relaxed">{q.explanation}</p>
 </div>
 )}
 </div>
 );
 })}
 </div>
 )}

 {/* --- 3. VISUAL MATH VIEW --- */}
 {transformType === 'visualMath' && visualMathResult && (
 <div className="space-y-md">
 <div className="bg-surface-container-low rounded-2xl p-lg border border-surface-variant space-y-md shadow-ambient">
 <h4 className="font-headline-md text-primary">{visualMathResult.title}</h4>
 
 {/* Formula banner */}
 <div className="bg-primary-container/30 p-4 rounded-2xl text-center border border-primary/20">
 <span className="text-xs uppercase font-label-md text-on-primary-container block mb-1">
 Công thức then chốt
 </span>
 <span className="font-stat-number text-xl text-primary font-bold">
 {visualMathResult.formula}
 </span>
 </div>

 {/* Percentage / Fraction Bar Visual */}
 <div className="space-y-2 pt-2">
 <div className="flex justify-between text-xs font-medium text-on-surface-variant">
 <span>Mô hình tỷ lệ (100%)</span>
 <span className="text-primary font-bold">Phần cần tính: 15%</span>
 </div>
 <div className="h-8 bg-surface-variant rounded-xl overflow-hidden flex border border-surface-variant">
 <div className="h-full bg-primary text-on-primary text-xs font-bold flex items-center justify-center w-[15%] transition-all">
 15%
 </div>
 <div className="h-full bg-surface-container text-on-surface-variant text-xs flex items-center justify-center flex-1">
 85% còn lại
 </div>
 </div>
 </div>

 {/* Steps */}
 <div className="space-y-sm pt-2">
 <h5 className="font-label-md text-xs uppercase font-bold text-on-surface-variant">
 Các bước tính nhẩm:
 </h5>
 {visualMathResult.steps.map((st, sIdx) => (
 <div
 key={sIdx}
 className="bg-surface p-3.5 rounded-xl border border-surface-variant flex items-center justify-between text-xs"
 >
 <div>
 <span className="font-bold text-primary mr-2">Bước {st.stepNumber}:</span>
 <span className="text-on-surface font-medium">{st.title}</span>
 <p className="text-on-surface-variant mt-0.5">{st.description}</p>
 </div>
 <span className="px-3 py-1 bg-surface-container-high rounded-lg font-mono font-bold text-on-surface">
 {st.mathExpr}
 </span>
 </div>
 ))}
 </div>

 <div className="p-3 bg-secondary-container/20 rounded-xl text-xs text-secondary font-medium">
 💡 {visualMathResult.practicalTakeaway}
 </div>
 </div>
 </div>
 )}

 {/* --- 4. AUDIO VIEW --- */}
 {transformType === 'audio' && audioResult && (
 <div className="space-y-md">
 <div className="bg-surface-container-low rounded-2xl p-lg border border-surface-variant space-y-md shadow-ambient">
 <div className="flex items-center justify-between">
 <div>
 <h4 className="font-headline-md text-on-surface">{audioResult.title}</h4>
 <p className="text-xs text-on-surface-variant">
 Thời lượng ước tính: ~{audioResult.estimatedSeconds} giây
 </p>
 </div>
 <button
 onClick={handleToggleAudio}
 className={`px-5 py-2.5 rounded-full font-label-md text-xs flex items-center gap-2 transition-all ${
 isPlayingAudio
 ? 'bg-error text-on-error shadow-md'
 : 'bg-primary text-on-primary shadow-md hover:opacity-90'
 }`}
 >
 <span className="material-symbols-outlined text-[18px]">
 {isPlayingAudio ? 'pause' : 'play_arrow'}
 </span>
 <span>{isPlayingAudio ? 'Tạm dừng đọc' : 'Nghe giọng đọc RIVER'}</span>
 </button>
 </div>

 {/* Audio Progress Bar */}
 {isPlayingAudio && (
 <div className="w-full bg-surface-variant h-1.5 rounded-full overflow-hidden">
 <div
 className="bg-primary h-full transition-all duration-300"
 style={{ width: `${audioProgressPercent}%` }}
 ></div>
 </div>
 )}

 {/* Spoken Text Script */}
 <div className="bg-surface p-md rounded-2xl border border-surface-variant space-y-sm">
 <span className="text-xs font-label-md text-primary uppercase font-bold tracking-wider">
 Văn bản đọc đồng hành:
 </span>
 <p className="font-body-lg text-on-surface leading-relaxed whitespace-pre-wrap">
 {audioResult.spokenScript}
 </p>
 </div>
 </div>
 </div>
 )}

 {/* --- 5. LITERAL EXPLANATION VIEW --- */}
 {transformType === 'literal' && literalResult && (
 <div className="space-y-md">
 <div className="bg-surface-container-low rounded-2xl p-lg border border-surface-variant space-y-md shadow-ambient">
 <div className="space-y-sm">
 <span className="text-xs font-bold uppercase text-primary tracking-wider">
 1. Nghĩa trực tiếp (Nghĩa đen)
 </span>
 <p className="font-body-lg text-on-surface bg-surface p-md rounded-2xl border border-surface-variant">
 {literalResult.directMeaning}
 </p>
 </div>

 <div className="space-y-sm">
 <span className="text-xs font-bold uppercase text-secondary tracking-wider">
 2. Nghĩa hình tượng & Ý nghĩa sâu xa
 </span>
 <p className="font-body-lg text-on-surface bg-surface p-md rounded-2xl border border-surface-variant">
 {literalResult.figurativeMeaning}
 </p>
 </div>

 <div className="space-y-sm">
 <span className="text-xs font-bold uppercase text-tertiary tracking-wider">
 3. Bối cảnh & Ví dụ cụ thể
 </span>
 <p className="font-body-lg text-on-surface bg-surface p-md rounded-2xl border border-surface-variant">
 {literalResult.context}
 </p>
 </div>
 </div>
 </div>
 )}

 {/* --- 6. DIAGRAM VIEW --- */}
 {transformType === 'diagram' && diagramResult && (
 <div className="space-y-md">
 <div className="bg-surface-container-low rounded-2xl p-lg border border-surface-variant space-y-md shadow-ambient">
 <h4 className="font-headline-md text-primary">{diagramResult.title}</h4>
 
 {/* Visual Node Hierarchy */}
 <div className="p-md bg-surface rounded-2xl border border-surface-variant space-y-md">
 <div className="p-4 rounded-xl bg-primary text-on-primary font-bold text-center shadow-xs">
 {diagramResult.root}
 </div>

 <div className="grid grid-cols-1 gap-md pt-2">
 {diagramResult.branches.map((br, bIdx) => (
 <div
 key={bIdx}
 className="bg-surface-container-low p-4 rounded-xl border border-primary/20 space-y-2"
 >
 <h5 className="font-headline-md text-sm text-primary font-bold">
 {br.name}
 </h5>
 <ul className="space-y-1.5 text-xs text-on-surface">
 {br.items.map((item, itIdx) => (
 <li key={itIdx} className="flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-primary/60"></span>
 <span>{item}</span>
 </li>
 ))}
 </ul>
 </div>
 ))}
 </div>
 </div>
 </div>
 </div>
 )}

 {/* --- 7. SUMMARY VIEW --- */}
 {transformType === 'summary' && summaryResult && (
 <div className="space-y-md">
 <div className="bg-surface-container-low rounded-2xl p-lg border border-surface-variant space-y-md shadow-ambient">
 <h4 className="font-headline-md text-primary">Điểm cốt lõi cần nhớ</h4>
 <ul className="space-y-2 font-body-lg text-on-surface">
 {summaryResult.keyTakeaways.map((k, i) => (
 <li key={i} className="flex items-start gap-2.5">
 <span className="material-symbols-outlined text-primary text-[20px] shrink-0">
 check_circle
 </span>
 <span>{k}</span>
 </li>
 ))}
 </ul>

 {summaryResult.quickCheck && (
 <div className="bg-primary-container/20 p-4 rounded-2xl border border-primary/20 text-xs">
 <span className="font-bold text-primary block mb-1">
 Câu hỏi tự vấn nhanh:
 </span>
 <span>{summaryResult.quickCheck}</span>
 </div>
 )}
 </div>
 </div>
 )}

 {/* --- 8. CHALLENGE VIEW --- */}
 {transformType === 'challenge' && challengeResult && (
 <div className="space-y-md">
 <div className="bg-surface-container-low rounded-2xl p-lg border border-surface-variant space-y-md shadow-ambient">
 <span className="px-3 py-1 bg-secondary-container/40 text-secondary font-bold text-xs rounded-full">
 Thử thách thực hành
 </span>
 <h4 className="font-headline-md text-on-surface">{challengeResult.scenario}</h4>
 <div className="bg-surface p-4 rounded-2xl border border-surface-variant text-sm font-medium text-on-surface">
 🎯 <span className="font-bold">Nhiệm vụ:</span> {challengeResult.mission}
 </div>
 <div className="space-y-1 text-xs text-on-surface-variant">
 <span className="font-bold text-on-surface">Manh mối:</span>
 {challengeResult.clues.map((c, i) => (
 <div key={i}>• {c}</div>
 ))}
 </div>
 </div>
 </div>
 )}

 {/* In-context AI Tutor Helper Grounded in this Document */}
 <div className="bg-surface-container-low rounded-3xl p-lg border border-surface-variant space-y-md">
 <div className="flex items-center gap-2">
 <span className="material-symbols-outlined text-primary text-[22px]">smart_toy</span>
 <h4 className="font-headline-md text-on-surface">Hỏi RIVER về tài liệu này</h4>
 </div>

 {tutorChat.length > 0 && (
 <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
 {tutorChat.map((msg, idx) => (
 <div
 key={idx}
 className={`p-3 rounded-2xl text-xs ${
 msg.sender === 'user'
 ? 'bg-primary text-on-primary ml-auto max-w-[80%]'
 : 'bg-surface border border-surface-variant text-on-surface max-w-[85%]'
 }`}
 >
 {msg.text}
 </div>
 ))}
 </div>
 )}

 <div className="flex gap-2">
 <input
 type="text"
 value={tutorQuestion}
 onChange={e => setTutorQuestion(e.target.value)}
 onKeyDown={e => e.key === 'Enter' && handleAskTutor()}
 placeholder="Hỏi về chỗ bạn chưa rõ trong bài này..."
 className="flex-1 px-4 py-2.5 rounded-xl bg-surface border border-surface-variant text-xs text-on-surface focus:outline-none focus:border-primary"
 />
 <button
 onClick={handleAskTutor}
 disabled={!tutorQuestion.trim() || isAskingTutor}
 className="px-4 py-2.5 rounded-xl bg-primary text-on-primary font-label-md text-xs hover:opacity-90 disabled:opacity-40"
 >
 {isAskingTutor ? '...' : 'Hỏi'}
 </button>
 </div>
 </div>

 {/* Learning Feedback & Completion Action */}
 <div className="bg-gradient-to-r from-primary-container/20 to-secondary-container/20 p-lg rounded-3xl border border-primary/15 text-center space-y-md">
 <h4 className="font-headline-md text-on-surface">
 {feedbackSaved
 ? 'Đã ghi nhận kết quả học tập & tặng +3 💎'
 : 'Bạn thấy cách tiếp cận này thế nào?'}
 </h4>

 {!feedbackSaved ? (
 <div className="flex flex-wrap justify-center gap-2">
 {['Dễ hiểu', 'Khó hiểu quá', 'Quá dài', 'Muốn cách khác', 'Cần thêm ví dụ'].map(
 opt => (
 <button
 key={opt}
 onClick={() => handleSaveFeedback(opt)}
 className="px-4 py-2 rounded-full bg-surface border border-surface-variant text-xs font-label-md text-on-surface hover:bg-primary-container/30 hover:border-primary transition-all"
 >
 {opt}
 </button>
 )
 )}
 </div>
 ) : (
 <div className="space-y-md">
 <p className="text-xs text-on-surface-variant">
 Phản hồi"{selectedFeedbackOption}" sẽ giúp RIVER tự động điều chỉnh độ dài và
 phong cách cho các bài tiếp theo của bạn!
 </p>
 <div className="flex justify-center gap-3">
 <button
 onClick={handleStartCustomLesson}
 className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-xs shadow-sm hover:opacity-90 cursor-pointer"
 >
 Học bài học này ngay
 </button>
 <button
 onClick={() => navigate('/progress')}
 className="px-6 py-2.5 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-xs shadow-sm hover:opacity-90"
 >
 Xem tiến độ học
 </button>
 <button
 onClick={() => setStage('understood')}
 className="px-6 py-2.5 rounded-full bg-surface border border-surface-variant text-on-surface font-label-md text-xs hover:bg-surface-container"
 >
 Thử cách khác
 </button>
 </div>
 </div>
 )}
 </div>
 </div>
 )}
 </main>

 {/* Google Drive Browse Modal */}
 {isDriveModalOpen && (
 <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-scrim/40 backdrop-blur-sm animate-in fade-in duration-200">
 <div className="bg-surface-container-lowest border border-surface-variant rounded-3xl max-w-lg w-full p-6 shadow-ambient-lg space-y-4 max-h-[85vh] flex flex-col">
 <div className="flex items-center justify-between border-b border-surface-variant/40 pb-3">
 <div className="flex items-center gap-2.5">
 <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
 <span className="material-symbols-outlined text-2xl">cloud_download</span>
 </div>
 <div>
 <h3 className="font-headline-md text-on-surface">Tài liệu từ Google Drive</h3>
 <p className="text-xs text-on-surface-variant">Chọn tài liệu học tập để RIVER phân tích</p>
 </div>
 </div>
 <button
 onClick={() => setIsDriveModalOpen(false)}
 className="p-1 rounded-full text-on-surface-variant hover:bg-surface-variant"
 >
 <span className="material-symbols-outlined text-xl">close</span>
 </button>
 </div>

 <div className="flex-1 overflow-y-auto space-y-2 py-1">
 {isLoadingDrive ? (
 <div className="py-12 text-center text-xs text-on-surface-variant">
 <span className="material-symbols-outlined animate-spin text-2xl text-primary mb-2">sync</span>
 <p>Đang duyệt tài liệu học tập trên Google Drive...</p>
 </div>
 ) : driveFiles.length === 0 ? (
 <div className="py-10 text-center text-xs text-on-surface-variant">
 Không tìm thấy tài liệu phù hợp.
 </div>
 ) : (
 driveFiles.map(file => (
 <div
 key={file.id}
 onClick={() => handleSelectDriveFile(file)}
 className="p-3.5 rounded-2xl bg-surface border border-surface-variant/60 hover:border-primary hover:bg-primary-container/10 transition-all cursor-pointer flex items-start gap-3 group"
 >
 <div className="w-9 h-9 rounded-xl bg-surface-container flex items-center justify-center flex-shrink-0 text-primary">
 <span className="material-symbols-outlined text-xl">{file.icon}</span>
 </div>
 <div className="flex-1 min-w-0">
 <h4 className="font-medium text-xs text-on-surface group-hover:text-primary transition-colors truncate">
 {file.name}
 </h4>
 <p className="text-[11px] text-on-surface-variant line-clamp-2 mt-0.5 leading-relaxed">
 {file.contentPreview}
 </p>
 <div className="text-[10px] text-on-surface-variant/70 mt-1">
 Sửa đổi: {file.modifiedTime}
 </div>
 </div>
 <span className="material-symbols-outlined text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity text-base self-center">
 arrow_forward
 </span>
 </div>
 ))
 )}
 </div>

 <div className="pt-2 border-t border-surface-variant/40 flex items-center justify-between text-xs text-on-surface-variant">
 <span>Chỉ mở tài liệu được chọn</span>
 <button
 onClick={() => setIsDriveModalOpen(false)}
 className="px-4 py-2 rounded-xl bg-surface-container text-on-surface font-semibold hover:bg-surface-container-high"
 >
 Đóng
 </button>
 </div>
 </div>
 </div>
 )}

 {/* Google Auth Modal for Drive */}
 {isAuthModalOpen && (
 <GoogleAuthModal
 isOpen={isAuthModalOpen}
 serviceName="drive"
 onClose={() => setIsAuthModalOpen(false)}
 onConfirm={async () => {
 await googleIntegration.connectService('drive');
 setIsAuthModalOpen(false);
 handleOpenDriveModal();
 }}
 />
 )}
 </div>
 );
}
