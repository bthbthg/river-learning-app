import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useAuth } from '../lib/AuthContext';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { audioService } from '../services/AudioService';
import { lyriaMusicService } from '../services/LyriaMusicService';
import { adaptiveLearningService } from '../services/AdaptiveLearningService';
import { lessonEngine } from '../services/LessonEngine';
import { skillsService } from '../services/SkillsService';
import { vocabularyService } from '../services/VocabularyService';
import { progressService } from '../services/ProgressService';
import {
 DeepLesson,
 LessonActivity,
 RepresentationType,
 SupportProfile,
 MistakeRecord,
 InterruptedSession
} from '../types';

import ActivityHeader from '../components/lesson/ActivityHeader';
import ActivityContent from '../components/lesson/ActivityContent';
import QuestionInteractions from '../components/lesson/QuestionInteractions';
import {
 ProgressiveHintDrawer,
 RepresentationSwitcherModal,
 LessonRecapScreen
} from '../components/lesson/FeedbackAndHints';

export default function LessonScreen() {
 const { lessonId = 'demo-math' } = useParams();
 const navigate = useNavigate();
 const { user } = useAuth();

 // 1. Core lesson data & profile
 const rawLesson: DeepLesson = useMemo(() => {
 return lessonEngine.getLesson(lessonId);
 }, [lessonId]);

 const [supportProfile, setSupportProfile] = useState<SupportProfile>(
 adaptiveLearningService.getProfile()
 );

 // Read check-in state from localStorage if recent (within 12 hours)
 const checkinData = useMemo(() => {
 try {
 const item = localStorage.getItem('river_latest_checkin');
 if (item) {
 const parsed = JSON.parse(item);
 if (Date.now() - parsed.timestamp < 12 * 60 * 60 * 1000) {
 return parsed;
 }
 }
 } catch (e) {
 console.warn('Error reading latest check-in for lesson adaptation:', e);
 }
 return null;
 }, []);

 const [targetDuration] = useState<number>(
 checkinData?.availableMinutes || rawLesson.estimatedMinutes || 10
 );
 const [energyLevel] = useState<'low' | 'medium' | 'high'>(
 checkinData?.energyLevel || 'medium'
 );

 // Adapted sequence of activities
 const activities: LessonActivity[] = useMemo(() => {
 return lessonEngine.getAdaptedActivities(
 rawLesson,
 targetDuration,
 energyLevel,
 supportProfile
 );
 }, [rawLesson, targetDuration, energyLevel, supportProfile]);

 // Active step & representations
 const [currentIndex, setCurrentIndex] = useState<number>(0);
 const [activeRepresentation, setActiveRepresentation] = useState<RepresentationType>('text');

 // Interaction answers & hint states
 const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
 const [attemptCounts, setAttemptCounts] = useState<Record<string, number>>({});
 const [currentHintLevel, setCurrentHintLevel] = useState<number>(1);

 // Modals & Drawers
 const [isHintOpen, setIsHintOpen] = useState<boolean>(false);
 const [isRepSwitcherOpen, setIsRepSwitcherOpen] = useState<boolean>(false);
 const [isCalmMode, setIsCalmMode] = useState<boolean>(supportProfile?.calmDensity || false);
 const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);

 // Feedback bar state
 const [feedbackStatus, setFeedbackStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');
 const [isCompleted, setIsCompleted] = useState<boolean>(false);

 // Session elapsed timer
 const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
 const timerRef = useRef<any>(null);

 // Interrupted session resume banner
 const [resumePrompt, setResumePrompt] = useState<InterruptedSession | null>(null);

 const currentActivity: LessonActivity = activities[currentIndex] || activities[0];

 // 2. Initialize and check for existing interrupted session
 useEffect(() => {
 lyriaMusicService.onRouteContext('Study');

 const savedSession = lessonEngine.getSavedSession(rawLesson.lessonId);
 if (savedSession && savedSession.currentStepIndex > 0 && savedSession.currentStepIndex < activities.length) {
 setResumePrompt(savedSession);
 }

 // Auto-select representation based on profile
 if (supportProfile?.numericSupport === 'strong' && rawLesson.subject === 'Toán') {
 setActiveRepresentation('chunk');
 } else if (supportProfile?.readingSupport === 'strong') {
 setActiveRepresentation('chunk');
 } else {
 setActiveRepresentation('text');
 }

 // Timer start
 timerRef.current = setInterval(() => {
 setElapsedSeconds((prev) => prev + 1);
 }, 1000);

 return () => {
 if (timerRef.current) clearInterval(timerRef.current);
 };
 }, [rawLesson.lessonId, rawLesson.subject]);

 // Subscribe to profile changes
 useEffect(() => {
 const unsub = adaptiveLearningService.subscribe(() => {
 setSupportProfile(adaptiveLearningService.getProfile());
 });
 return unsub;
 }, []);

 // Autosave progress on meaningful state changes (NOT every second)
 useEffect(() => {
 if (!isCompleted && currentIndex > 0) {
 const sessionData: InterruptedSession = {
 lessonId: rawLesson.lessonId,
 lessonTitle: rawLesson.title,
 subject: rawLesson.subject,
 currentStepIndex: currentIndex,
 totalSteps: activities.length,
 activeRepresentation,
 activityId: currentActivity?.id || '',
 targetDurationMinutes: targetDuration,
 answers: userAnswers,
 attemptCounts,
 timestamp: Date.now(),
 elapsedSeconds
 };
 lessonEngine.saveSessionProgress(sessionData);
 }
 }, [currentIndex, activeRepresentation, feedbackStatus, isCompleted]);

 // 3. TTS Speech helper
 const speakText = (text: string) => {
 if ('speechSynthesis' in window) {
 window.speechSynthesis.cancel();
 const utterance = new SpeechSynthesisUtterance(text);
 utterance.lang = rawLesson.subject === 'Tiếng Anh' ? 'en-US' : 'vi-VN';
 utterance.rate = 0.9;

 setIsAudioPlaying(true);
 lyriaMusicService.duckMusic(0.2, 300);

 utterance.onend = () => {
 setIsAudioPlaying(false);
 lyriaMusicService.unduckMusic(400);
 };
 utterance.onerror = () => {
 setIsAudioPlaying(false);
 lyriaMusicService.unduckMusic(300);
 };

 window.speechSynthesis.speak(utterance);
 }
 };

 // 4. Resume saved session handler
 const handleResumeSession = () => {
 if (resumePrompt) {
 setCurrentIndex(resumePrompt.currentStepIndex);
 setUserAnswers(resumePrompt.answers || {});
 setAttemptCounts(resumePrompt.attemptCounts || {});
 setActiveRepresentation(resumePrompt.activeRepresentation || 'text');
 setElapsedSeconds(resumePrompt.elapsedSeconds || 0);
 setResumePrompt(null);
 audioService.playClickSound();
 }
 };

 const handleDismissResume = () => {
 lessonEngine.clearSavedSession();
 setResumePrompt(null);
 };

 // 5. Check Answer Logic
 const handleCheckAnswer = () => {
 if (!currentActivity.question) return;

 const ans = (userAnswers[currentActivity.id] || '').trim();
 const correct = currentActivity.question.correctAnswer;
 const acceptable = currentActivity.question.acceptableAnswers || [];

 let isCorrect = false;

 if (currentActivity.interactionType === 'matching') {
 isCorrect = ans === 'matched';
 } else if (currentActivity.interactionType === 'ordering') {
 isCorrect = ans === 'ordered';
 } else if (typeof correct === 'string') {
 const cleanUser = ans.toLowerCase().replace(/[,.\sđ%]/g, '');
 const cleanCorrect = correct.toLowerCase().replace(/[,.\sđ%]/g, '');
 const cleanAcceptable = acceptable.map((a) => a.toLowerCase().replace(/[,.\sđ%]/g, ''));

 // Use exact match — NOT substring includes() — to prevent false positives
 // e.g."không phải 50" must NOT match when correct answer is"50"
 isCorrect =
 cleanUser === cleanCorrect ||
 cleanAcceptable.some((acc) => cleanUser === acc);
 } else if (typeof correct === 'number') {
 const num = parseFloat(ans.replace(/[,.\sđ%]/g, ''));
 isCorrect = !isNaN(num) && num === correct;
 }

 if (isCorrect) {
 audioService.playSuccessSound();
 lyriaMusicService.playCompletionCue('Small Spark');
 setFeedbackStatus('correct');

 // Record outcome to AdaptiveLearningService
 adaptiveLearningService.recordRepresentationOutcome({
 conceptId: currentActivity.id,
 conceptTitle: currentActivity.title,
 subject: rawLesson.subject,
 representation: activeRepresentation,
 accuracy: (attemptCounts[currentActivity.id] || 0) === 0 ? 1 : 0.75,
 hintUsageCount: currentHintLevel - 1,
 completionTimeSeconds: 15
 });

 // Update skill mastery in skillsService
 skillsService.recordActivityCompletion(rawLesson.lessonId, rawLesson.subject, true);
 } else {
 audioService.playClickSound();
 setFeedbackStatus('incorrect');

 // Increment attempt count
 const attempts = (attemptCounts[currentActivity.id] || 0) + 1;
 setAttemptCounts((prev) => ({ ...prev, [currentActivity.id]: attempts }));

 // Update skill mastery in skillsService
 skillsService.recordActivityCompletion(rawLesson.lessonId, rawLesson.subject, false);

 // Record mistake to Mistake Bank
 lessonEngine.recordMistake({
 lessonId: rawLesson.lessonId,
 lessonTitle: rawLesson.title,
 subject: rawLesson.subject,
 activityId: currentActivity.id,
 prompt: currentActivity.question.prompt,
 userAnswer: ans,
 correctAnswer: String(currentActivity.question.correctAnswer),
 explanation: currentActivity.question.explanation
 });

 // Automatically bump hint level if failed multiple times
 if (attempts >= 2 && currentHintLevel < currentActivity.question.hints.length) {
 setCurrentHintLevel((prev) => prev + 1);
 }
 }
 };

 // 6. Navigation between activities
 const handleNextActivity = () => {
 setFeedbackStatus('idle');
 setCurrentHintLevel(1);

 if (currentIndex < activities.length - 1) {
 setCurrentIndex((prev) => prev + 1);
 audioService.playClickSound();
 } else {
 // Completed all activities in lesson
 setIsCompleted(true);
 lessonEngine.clearSavedSession();
 lyriaMusicService.playCompletionCue('Soft Landing');
 }
 };

  const handleFinishLesson = async (paceFeedback?: string) => {
    try {
      await progressService.recordLessonSession({
        userId: user?.uid,
        lessonId: rawLesson.lessonId,
        lessonTitle: rawLesson.title,
        subject: rawLesson.subject,
        durationMinutes: Math.max(1, Math.ceil(elapsedSeconds / 60)),
        totalSteps: activities.length,
        representationUsed: currentActivity?.type || 'standard',
        paceFeedback,
        scorePercent: 100,
      });
    } catch (e) {
      console.warn('Error recording session with progressService:', e);
    }
    navigate('/progress');
  };

 // 7. Render Completion / Recap View
 if (isCompleted) {
 return (
 <div className="bg-background text-on-background min-h-full">
 <LessonRecapScreen
 lesson={rawLesson}
 elapsedSeconds={elapsedSeconds}
 mistakes={lessonEngine.getMistakes(rawLesson.lessonId)}
 onFinish={handleFinishLesson}
 />
 </div>
 );
 }

  // Available representations for current activity
  const availableReps: RepresentationType[] = ['text'];
  if (currentActivity.alternativeRepresentations?.chunk) availableReps.push('chunk');
  if (currentActivity.alternativeRepresentations?.example) availableReps.push('example');
  if (currentActivity.alternativeRepresentations?.simple) availableReps.push('simple');
  if (currentActivity.alternativeRepresentations?.literal) availableReps.push('literal');
  if (currentActivity.alternativeRepresentations?.diagram) availableReps.push('diagram');
  if (currentActivity.alternativeRepresentations?.visualMath || currentActivity.visualType === 'math') availableReps.push('visualMath');

 const currentAnswer = userAnswers[currentActivity.id] || '';
 const isQuestionActivity = !!currentActivity.question;

 return (
 <div
 className={`bg-background text-on-background min-h-full flex flex-col antialiased ${
 isCalmMode ? 'bg-surface-container-lowest' : ''
 }`}
 >
 {/* Top Header */}
 <ActivityHeader
 currentStepIndex={currentIndex}
 totalSteps={activities.length}
 currentStage={currentActivity.stage}
 subject={rawLesson.subject}
 durationMinutes={targetDuration}
 onClose={() => navigate('/home')}
 onOpenRepresentationSwitcher={() => setIsRepSwitcherOpen(true)}
 onToggleAudio={() =>
 speakText(`${currentActivity.title}. ${currentActivity.content}`)
 }
 isAudioPlaying={isAudioPlaying}
 onToggleCalmMode={() => setIsCalmMode(!isCalmMode)}
 isCalmMode={isCalmMode}
 />

 {/* Main Content Area */}
 <main className="flex-1 max-w-2xl mx-auto w-full px-4 pt-[76px] pb-28 flex flex-col justify-between">
 {/* Interrupted Session Resume Toast */}
 {resumePrompt && (
 <div className="my-3 p-3.5 bg-primary/10 border border-primary/30 rounded-2xl flex items-center justify-between gap-3 animate-fade-in shadow-xs">
 <div className="flex items-center gap-2.5">
 <span className="material-symbols-outlined text-primary text-[20px]">
 history
 </span>
 <div className="text-xs">
 <span className="font-bold text-on-surface">Tiếp tục từ lần trước? </span>
 <span className="text-on-surface-variant">
 (Bước {resumePrompt.currentStepIndex + 1} / {resumePrompt.totalSteps})
 </span>
 </div>
 </div>
 <div className="flex items-center gap-1.5 shrink-0">
 <button
 onClick={handleResumeSession}
 className="px-3 py-1 bg-primary text-on-primary rounded-xl text-xs font-bold hover:bg-primary/90 transition-colors"
 >
 Tiếp tục
 </button>
 <button
 onClick={handleDismissResume}
 className="p-1 text-on-surface-variant hover:text-on-surface rounded-lg"
 title="Bỏ qua"
 >
 <span className="material-symbols-outlined text-[16px]">close</span>
 </button>
 </div>
 </div>
 )}

 {/* Activity Content Body */}
 <div className="space-y-6 my-auto pt-2">
 <ActivityContent
 activity={currentActivity}
 activeRepresentation={activeRepresentation}
 supportProfile={supportProfile}
 onSpeak={speakText}
 />

 {/* Interactive Question Component if applicable */}
 {isQuestionActivity && currentActivity.question && (
 <div className="bg-surface-container-lowest rounded-3xl p-5 border border-surface-variant/50 shadow-ambient space-y-4">
 <QuestionInteractions
 interactionType={currentActivity.interactionType}
 question={currentActivity.question}
 userAnswer={currentAnswer}
 onAnswerChange={(ans) => {
 setUserAnswers((prev) => ({ ...prev, [currentActivity.id]: ans }));
 if (feedbackStatus !== 'idle') setFeedbackStatus('idle');
 }}
 disabled={feedbackStatus === 'correct'}
 />
 </div>
 )}
 </div>
 </main>

 {/* Bottom Sticky Action / Feedback Sheet */}
 <footer className="fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-xl border-t border-surface-variant/30 py-3.5 px-4 shadow-lg">
 <div className="max-w-2xl mx-auto flex flex-col gap-2">
 {/* Feedback Status Alert */}
 {feedbackStatus === 'correct' && (
 <div className="p-3 bg-secondary/15 border border-secondary/30 rounded-2xl flex items-center justify-between gap-3 animate-in fade-in slide-in-from-bottom-2">
 <div className="flex items-center gap-2.5">
 <div className="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0">
 <span className="material-symbols-outlined text-[18px]">check</span>
 </div>
 <div>
 <div className="text-xs font-bold text-secondary">Tuyệt vời! Chính xác.</div>
 {currentActivity.question?.explanation && (
 <div className="text-[11px] text-on-surface-variant line-clamp-1">
 {currentActivity.question.explanation}
 </div>
 )}
 </div>
 </div>
 <button
 onClick={handleNextActivity}
 className="py-2 px-5 bg-secondary text-on-secondary rounded-xl text-xs font-bold hover:bg-secondary/90 transition-all shrink-0 flex items-center gap-1"
 >
 <span>Tiếp tục</span>
 <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
 </button>
 </div>
 )}

 {feedbackStatus === 'incorrect' && (
 <div className="p-3 bg-error/10 border border-error/20 rounded-2xl flex items-center justify-between gap-3 animate-in fade-in slide-in-from-bottom-2">
 <div className="flex items-center gap-2.5">
 <span className="material-symbols-outlined text-error text-[20px]">
 info
 </span>
 <span className="text-xs font-semibold text-on-surface">
 Chưa hoàn toàn đúng — hãy thử lại hoặc mở gợi ý nhé!
 </span>
 </div>
 <div className="flex items-center gap-1.5 shrink-0">
 <button
 onClick={() => setIsHintOpen(true)}
 className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-xl text-xs font-bold hover:bg-primary/20 transition-colors"
 >
 Xem gợi ý
 </button>
 <button
 onClick={handleCheckAnswer}
 className="px-3 py-1.5 bg-primary text-on-primary rounded-xl text-xs font-bold hover:bg-primary/90 transition-colors"
 >
 Thử lại
 </button>
 </div>
 </div>
 )}

 {/* Default Control Bar */}
 {feedbackStatus === 'idle' && (
 <div className="flex items-center justify-between gap-3">
 {isQuestionActivity && currentActivity.question?.hints && (
 <button
 type="button"
 onClick={() => setIsHintOpen(true)}
 className="py-3 px-4 rounded-2xl bg-surface-container-low text-primary border border-surface-variant font-bold text-xs hover:bg-surface-container transition-colors flex items-center gap-1.5 shrink-0"
 >
 <span className="material-symbols-outlined text-[18px]">lightbulb</span>
 <span>Gợi ý</span>
 </button>
 )}

 <button
 type="button"
 onClick={isQuestionActivity ? handleCheckAnswer : handleNextActivity}
 disabled={isQuestionActivity && !currentAnswer}
 className="flex-1 py-3.5 rounded-2xl bg-primary text-on-primary font-bold text-sm hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed shadow-ambient transition-all flex items-center justify-center gap-2"
 >
 <span>
 {isQuestionActivity
 ? 'Kiểm tra câu trả lời'
 : currentIndex === activities.length - 1
 ? 'Xem tổng kết bài học'
 : 'Tiếp tục bước tiếp theo'}
 </span>
 <span className="material-symbols-outlined text-[18px]">
 {isQuestionActivity ? 'done_all' : 'arrow_forward'}
 </span>
 </button>
 </div>
 )}
 </div>
 </footer>

 {/* Progressive Hint Drawer */}
 {currentActivity.question?.hints && (
 <ProgressiveHintDrawer
 isOpen={isHintOpen}
 hints={currentActivity.question.hints}
 currentHintLevel={currentHintLevel}
 onNextHint={() => setCurrentHintLevel((prev) => prev + 1)}
 onClose={() => setIsHintOpen(false)}
 />
 )}

 {/* Representation Switcher Modal */}
 <RepresentationSwitcherModal
 isOpen={isRepSwitcherOpen}
 activeRepresentation={activeRepresentation}
 availableRepresentations={availableReps}
 onSelect={(rep) => {
 setActiveRepresentation(rep);
 audioService.playClickSound();
 }}
 onClose={() => setIsRepSwitcherOpen(false)}
 />
 </div>
 );
}
