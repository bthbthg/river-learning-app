export type AppScreen = 'welcome' | 'onboarding' | 'checkin' | 'main';
export type MainTab = 'home' | 'learn' | 'explore' | 'progress' | 'profile';

export type SupportIntensity = 'off' | 'gentle' | 'strong';

export interface SupportProfile {
  attentionSupport: SupportIntensity;
  readingSupport: SupportIntensity;
  numericSupport: SupportIntensity;
  sensorySupport: SupportIntensity;
  languageSupport: SupportIntensity;
  taskInitiationSupport: SupportIntensity;
  agencySupport: SupportIntensity;
  audioSupport: SupportIntensity;

  // Visual & Presentation specifics
  reducedMotion: boolean;
  calmDensity: boolean;
  fontFamily: 'default' | 'lexend' | 'atkinson' | 'dyslexic';
  fontSize: 'standard' | 'large' | 'extra-large';
  lineHeight: 'standard' | 'spacious' | 'relaxed';
  readingRuler: boolean;

  // Presets
  activePreset?: 'custom' | 'calm_chunks' | 'visual_first' | 'audio_assisted' | 'direct_step';
}

export type RepresentationType = 
  | 'text' 
  | 'chunk' 
  | 'diagram' 
  | 'example' 
  | 'audio' 
  | 'practice' 
  | 'simple' 
  | 'visualMath' 
  | 'literal';

export interface InferredLearningSignal {
  id: string;
  conceptId: string;
  conceptTitle: string;
  insight: string; // e.g. "Bạn hoàn thành tốt hơn 45% khi xem qua ví dụ thực tế."
  preferredRepresentation: RepresentationType;
  confidence: number; // 0 to 1
  createdAt: number;
  rejected?: boolean;
}

export interface RepresentationAnalytics {
  conceptId: string;
  conceptTitle: string;
  subject: string;
  representationsTested: {
    type: RepresentationType;
    accuracy: number;
    hintUsageCount: number;
    completionTimeSeconds: number;
    completed: boolean;
    userFeedback?: 'easy' | 'difficult' | 'neutral';
    timestamp: number;
  }[];
}

// Deep Lesson Activity & Interaction System
export type LessonStage = 'learn' | 'practice' | 'apply' | 'review';

export type LessonActivityType = 
  | 'intro'
  | 'context'
  | 'concept'
  | 'example'
  | 'guidedPractice'
  | 'independentPractice'
  | 'application'
  | 'recall'
  | 'review'
  | 'recap'
  | 'checkpoint';

export type QuestionInteractionType = 
  | 'reading'
  | 'multipleChoice'
  | 'numeric'
  | 'shortAnswer'
  | 'trueFalse'
  | 'matching'
  | 'ordering'
  | 'classification'
  | 'fillBlank'
  | 'visualMath'
  | 'codeTrace'
  | 'scenarioChoice'
  | 'prediction';

export interface MatchingPair {
  left: string;
  right: string;
}

export interface OrderingItem {
  id: string;
  text: string;
  correctOrder: number;
}

export interface ClassificationItem {
  id: string;
  text: string;
  category: string;
}

export interface VisualMathStep {
  label: string;
  formula: string;
  explanation: string;
}

export interface QuestionData {
  prompt: string;
  subPrompt?: string;
  options?: string[];
  correctAnswer: string | string[] | number | boolean;
  acceptableAnswers?: string[];
  hints: string[]; // 4 progressive levels (1: concept, 2: first step, 3: subproblem, 4: scaffold)
  explanation: string;
  
  // Specific interaction payloads
  pairs?: MatchingPair[];
  items?: OrderingItem[];
  classificationItems?: ClassificationItem[];
  categories?: string[];
  blankSentence?: string; // e.g. "Khi giảm 15%, ta chỉ cần thanh toán [[answer]]% giá gốc."
  optionsBank?: string[]; // word bank for fill-in-the-blank
  visualSteps?: VisualMathStep[];
  codeSnippet?: string;
  codeSnippetLanguage?: string;
}

export interface LessonActivity {
  id: string;
  stage: LessonStage;
  type: LessonActivityType;
  interactionType: QuestionInteractionType;
  title: string;
  badge?: string;
  content: string;
  contextSnippet?: string;
  visualType?: 'math' | 'literature' | 'code' | 'english' | 'diagram' | 'formula' | 'timeline' | 'custom';
  visualData?: any;
  question?: QuestionData;
  alternativeRepresentations?: {
    chunk?: { title: string; steps: string[] };
    diagram?: { title: string; nodes: { id: string; label: string; description?: string }[] };
    example?: { title: string; realWorldStory: string; takeaway: string };
    audioText?: string;
    simple?: { title: string; summary: string };
    visualMath?: { breakdown: string; steps: string[] };
    literal?: { literal: string; context: string; figurative?: string };
  };
}

export interface DeepLesson {
  lessonId: string;
  subject: string;
  themeId: string;
  title: string;
  objective: string;
  estimatedMinutes: number; // default duration (e.g. 10)
  tags: string[];
  stages: LessonStage[];
  activities: LessonActivity[];
  takeaways: string[];
  prerequisiteTip?: string;
  challengeActivity?: LessonActivity;
  sourceMaterialId?: string;
}

export interface MistakeRecord {
  id: string;
  lessonId: string;
  lessonTitle: string;
  subject: string;
  activityId: string;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  reviewed: boolean;
  timestamp: number;
}

export interface InterruptedSession {
  lessonId: string;
  lessonTitle: string;
  subject: string;
  currentStepIndex: number;
  totalSteps: number;
  activeRepresentation: RepresentationType;
  activityId: string;
  targetDurationMinutes: number;
  answers: Record<string, string>;
  attemptCounts: Record<string, number>;
  timestamp: number;
  elapsedSeconds: number;
}

export interface UserPreferences {
  ageRange?: string;
  subjects: string[];
  learningStyles: string[];
  learningAids?: string[]; // e.g. 'short_content', 'visuals', 'audio', 'step_by_step', 'fewer_choices', 'agency', 'not_sure'
  supportProfile?: SupportProfile;
  inferredSignals?: InferredLearningSignal[];
  interests?: string[]; // e.g. ['Bóng đá', 'Khoa học', 'Lập trình']
}

// ─── Learner Context ────────────────────────────────────────────────────────
// Distilled context passed to transformation prompts and lesson compilation.
export interface LearnerContext {
  ageRange?: string;
  interests?: string[];
  attentionSupport?: SupportIntensity;
  readingSupport?: SupportIntensity;
  numericSupport?: SupportIntensity;
  languageSupport?: SupportIntensity;
  agencySupport?: SupportIntensity;
  audioSupport?: SupportIntensity;
  calmDensity?: boolean;
  activePreset?: string;
  preferredLearningStyle?: string;
  preferredSessionLength?: number;
  currentEnergy?: 'low' | 'medium' | 'high';
}

// ─── Mind Map ───────────────────────────────────────────────────────────────
export interface MindMapNode {
  id: string;
  label: string;
  definition?: string;
  example?: string;
  sourceExcerpt?: string;
  relationType?: 'cause' | 'effect' | 'sequence' | 'component' | 'comparison' | 'general';
  children?: MindMapNode[];
}

export interface MindMapData {
  materialId: string;
  root: MindMapNode;
  generatedAt: number;
}

// ─── Generated Visual ───────────────────────────────────────────────────────
export interface GeneratedVisual {
  cacheKey: string;
  imageUrl?: string;          // data URL if successfully generated
  imageData?: string;         // base64 raw bytes
  mimeType?: string;          // image/png or image/jpeg
  model?: string;             // gemini-3.1-flash-image
  visualData?: any;           // structured educational description
  prompt?: string;
  generatedAt: number;
  failed?: boolean;           // true if generation failed — lesson continues without image
}

// ─── Adaptive Learning Plan ────────────────────────────────────────────────
export interface AdaptivePlanConcept {
  id: string;
  title: string;
  keyPoint: string;
  sourceExcerpt?: string;
  priority: 'high' | 'medium' | 'low';
  needsVisual: boolean;
  visualType?: 'diagram' | 'process' | 'comparison' | 'timeline' | 'math';
  exampleAnalogyDomain?: string;
}

export interface AdaptiveLearningPlan {
  planId: string;
  materialId: string;
  materialTitle: string;
  materialSummary: string;
  learnerContext: LearnerContext;
  concepts: AdaptivePlanConcept[];
  recommendedRepresentation: RepresentationType;
  sessionGoal: string;
  estimatedMinutes: number;
  adaptationReasons: string[];
  learningPacing: 'micro_step' | 'guided_chunks' | 'standard_flow';
  practiceDensity: 'immediate_micro' | 'post_concept' | 'end_of_lesson';
  activities: LessonActivity[];
  generatedAt: number;
}

// ─── In-Lesson Struggle & Error Adaptation ──────────────────────────────────
export type StruggleClassification =
  | 'misconception'
  | 'low_confidence'
  | 'visual_need'
  | 'term_confusion'
  | 'step_confusion';

export interface AdaptedExplanation {
  classification: StruggleClassification;
  conceptTitle: string;
  headline: string; // e.g. "Thử nhìn theo góc độ này nhé?"
  adaptedContent: string; // concise, crystal-clear alternative explanation
  adaptedRepresentation: 'analogy' | 'visual_step' | 'literal' | 'chunk';
  analogyOrModel?: string; // concrete interest analogy or visual formula step
  quickCheckHint?: string; // gentle hint leading to correct answer
}
