
function generateInterestAnalogy(title: string, content: string, interests?: string[]): { title: string; realWorldStory: string; takeaway: string } {
  const primaryInterest = interests && interests.length > 0 ? interests[0].toLowerCase() : 'đời sống';
  
  if (primaryInterest.includes('bóng đá') || primaryInterest.includes('thể thao') || primaryInterest.includes('sports')) {
    return {
      title: 'Ví dụ liên hệ: Chiến thuật bóng đá',
      realWorldStory: `Hãy hình dung "${title}" giống như vai trò của một tiền vệ trung tâm: nhận bóng từ tuyến phòng ngự (đầu vào), quan sát nhịp độ trận đấu và phân phối đường chuyền sắc bén cho tiền đạo ghi bàn (đầu ra). Nếu thiếu bước này, đội hình sẽ mất sự kết nối.`,
      takeaway: `Nắm rõ cơ chế phối hợp nhịp nhàng giúp kiểm soát toàn bộ bài học "${title}".`
    };
  }

  if (primaryInterest.includes('công nghệ') || primaryInterest.includes('lập trình') || primaryInterest.includes('game') || primaryInterest.includes('tech')) {
    return {
      title: 'Ví dụ liên hệ: Hệ thống máy tính & phần mềm',
      realWorldStory: `Tương tự như cơ chế bộ nhớ đệm (Cache) trong CPU: thay vì phải xử lý dữ liệu thủ công từ đầu, "${title}" hoạt động như một tiến trình tối ưu hóa giúp truyền tải tài nguyên và năng lượng tức thì đến các thành phần trọng yếu.`,
      takeaway: `Tối ưu hóa từng bước giúp hệ thống vận hành mượt mà và chính xác.`
    };
  }

  if (primaryInterest.includes('âm nhạc') || primaryInterest.includes('nghệ thuật') || primaryInterest.includes('music')) {
    return {
      title: 'Ví dụ liên hệ: Giai điệu và hòa âm',
      realWorldStory: `Giống như một dàn nhạc giao hưởng, mỗi nhạc cụ đảm nhận một bè giai điệu riêng. "${title}" giữ vai trò như người nhạc trưởng giữ nhịp để các bè hòa quyện tạo thành bản nhạc hoàn chỉnh.`,
      takeaway: `Mỗi thành phần dù nhỏ đều đóng góp vào sự cân bằng tổng thể.`
    };
  }

  // Default everyday scenario
  return {
    title: 'Ví dụ liên hệ thực tiễn đời sống',
    realWorldStory: `Giống như hệ thống đèn tín hiệu giao thông tại ngã tư giờ cao điểm: "${title}" giúp phân luồng và điều tiết mọi hoạt động diễn ra tuần tự, tránh xảy ra tắc nghẽn hoặc sai sót.`,
    takeaway: `Áp dụng nguyên tắc điều phối giúp bạn giải quyết các tình huống thực tế hiệu quả.`
  };
}

import { DeepLesson, LessonActivity, MistakeRecord, InterruptedSession, SupportProfile, RepresentationType, QuestionInteractionType, AdaptedExplanation, LearnerContext } from '../types';
import { generateAdaptedExplanation } from './DeterministicTransformer';
import { LESSON_LIBRARY } from '../data/lessonLibrary';
import { adaptiveLearningService } from './AdaptiveLearningService';

const MISTAKES_STORAGE_KEY = 'river_mistake_bank';
const ACTIVE_SESSION_STORAGE_KEY_PREFIX = 'river_active_lesson_session_';

const MOJIBAKE_PATTERN = /(?:\u00C3[\u0020-\u00BF\u0080-\u009F]|\u00C4[\u0080-\u00BF]|\u00E1\u00BB[\u0080-\u00BF]|\u00E1\u00BA[\u0080-\u00BF]|\u00E2\u20AC[\u0080-\u00BF]|\u00EF\u00BF\u00BD|\uFFFD)/;

export class LessonEngineService {
  private mistakeBank: MistakeRecord[] = [];
  private listeners: Array<() => void> = [];

  constructor() {
    this.loadMistakes();
  }

  private loadMistakes() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const data = localStorage.getItem(MISTAKES_STORAGE_KEY);
        if (data) {
          if (MOJIBAKE_PATTERN.test(data)) {
            localStorage.removeItem(MISTAKES_STORAGE_KEY);
          } else {
            this.mistakeBank = JSON.parse(data);
          }
        }
      }
    } catch (e) {
      console.warn('Error loading mistake bank:', e);
    }
  }

  private saveMistakes() {
    try {
      localStorage.setItem(MISTAKES_STORAGE_KEY, JSON.stringify(this.mistakeBank));
      this.notify();
    } catch (e) {
      console.warn('Error saving mistake bank:', e);
    }
  }

  public subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(fn => fn());
  }

  // --- Mistake Bank Operations ---
  public recordMistake(params: {
    lessonId: string;
    lessonTitle?: string;
    subject?: string;
    activityId: string;
    questionId?: string;
    prompt?: string;
    questionPrompt?: string;
    userAnswer?: string;
    wrongAnswer?: any;
    correctAnswer: any;
    explanation?: string;
    representationUsed?: RepresentationType;
  }) {
    const actId = params.activityId || params.questionId || `q-${Date.now()}`;
    const promptText = params.prompt || params.questionPrompt || '';
    const userAns = params.userAnswer || (typeof params.wrongAnswer === 'string' ? params.wrongAnswer : JSON.stringify(params.wrongAnswer || ''));
    const correctAns = typeof params.correctAnswer === 'string' ? params.correctAnswer : JSON.stringify(params.correctAnswer || '');

    const existingIndex = this.mistakeBank.findIndex(m => m.lessonId === params.lessonId && m.activityId === actId);
    
    if (existingIndex >= 0) {
      this.mistakeBank[existingIndex] = {
        ...this.mistakeBank[existingIndex],
        userAnswer: userAns,
        correctAnswer: correctAns,
        explanation: params.explanation || this.mistakeBank[existingIndex].explanation || '',
        timestamp: Date.now(),
      };
    } else {
      const newRecord: MistakeRecord = {
        id: `mistake-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        lessonId: params.lessonId,
        lessonTitle: params.lessonTitle || params.lessonId,
        subject: params.subject || 'Tổng hợp',
        activityId: actId,
        prompt: promptText,
        userAnswer: userAns,
        correctAnswer: correctAns,
        explanation: params.explanation || '',
        reviewed: false,
        timestamp: Date.now(),
      };
      this.mistakeBank.push(newRecord);
    }

    this.saveMistakes();
  }

  public getMistakes(lessonId?: string): MistakeRecord[] {
    if (lessonId) {
      return this.mistakeBank.filter(m => m.lessonId === lessonId);
    }
    return [...this.mistakeBank];
  }

  // --- Session Progress Operations ---
  public getSavedSession(lessonId: string): InterruptedSession | null {
    try {
      const raw = localStorage.getItem(`${ACTIVE_SESSION_STORAGE_KEY_PREFIX}${lessonId}`);
      if (!raw) return null;
      if (MOJIBAKE_PATTERN.test(raw)) {
        this.clearSavedSession(lessonId);
        return null;
      }
      const data: InterruptedSession = JSON.parse(raw);
      // Valid for 24 hours
      if (Date.now() - data.timestamp > 24 * 60 * 60 * 1000) {
        this.clearSavedSession(lessonId);
        return null;
      }
      return data;
    } catch {
      return null;
    }
  }

  public saveSessionProgress(session: InterruptedSession) {
    try {
      localStorage.setItem(`${ACTIVE_SESSION_STORAGE_KEY_PREFIX}${session.lessonId}`, JSON.stringify(session));
    } catch (e) {
      console.warn('Error saving lesson session:', e);
    }
  }

  public clearSavedSession(lessonId?: string) {
    try {
      if (lessonId) {
        localStorage.removeItem(`${ACTIVE_SESSION_STORAGE_KEY_PREFIX}${lessonId}`);
      } else {
        // Clear all active sessions
        const keys = Object.keys(localStorage).filter(k => k.startsWith(ACTIVE_SESSION_STORAGE_KEY_PREFIX));
        keys.forEach(k => localStorage.removeItem(k));
      }
    } catch (e) {
      console.warn('Error clearing lesson session:', e);
    }
  }

  public getAllLessons(): DeepLesson[] {
    return Object.values(LESSON_LIBRARY);
  }

  public getLesson(lessonId: string): DeepLesson {
    if (LESSON_LIBRARY[lessonId]) {
      return LESSON_LIBRARY[lessonId];
    }
    
    const byTheme = Object.values(LESSON_LIBRARY).find(l => l.themeId === lessonId);
    if (byTheme) {
      return byTheme;
    }

    try {
      const cached = localStorage.getItem(`river_custom_lesson_${lessonId}`);
      if (cached) {
        if (MOJIBAKE_PATTERN.test(cached)) {
          localStorage.removeItem(`river_custom_lesson_${lessonId}`);
        } else {
          return JSON.parse(cached);
        }
      }
    } catch (e) {
      console.warn('Error reading custom lesson from localStorage:', e);
    }

    return LESSON_LIBRARY['demo-math'] || Object.values(LESSON_LIBRARY)[0];
  }

  public getAdaptedActivities(
    lesson: DeepLesson,
    durationMinutes: number = 10,
    energyLevel: 'low' | 'medium' | 'high' = 'medium',
    supportProfile?: SupportProfile
  ): LessonActivity[] {
    const allActivities = [...lesson.activities];
    if (allActivities.length === 0) return [];

    let targetCount = allActivities.length;

    if (durationMinutes <= 3 || energyLevel === 'low') {
      targetCount = Math.min(allActivities.length, 6);
    } else if (durationMinutes <= 5) {
      targetCount = Math.min(allActivities.length, 6);
    } else if (durationMinutes <= 10) {
      targetCount = Math.min(allActivities.length, 8);
    } else {
      targetCount = Math.min(allActivities.length, 12);
    }

    if (targetCount >= allActivities.length) {
      return allActivities;
    }

    const first = allActivities[0];
    const last = allActivities[allActivities.length - 1];
    const middle = allActivities.slice(1, -1);

    const neededMiddle = targetCount - 2;
    if (neededMiddle <= 0) return [first, last];

    const step = middle.length / neededMiddle;
    const selectedMiddle: LessonActivity[] = [];
    for (let i = 0; i < neededMiddle; i++) {
      const index = Math.min(Math.floor(i * step), middle.length - 1);
      selectedMiddle.push(middle[index]);
    }

    return [first, ...selectedMiddle, last];
  }

  // --- Document to Deep Lesson Compiler ---
  public compileMaterialToDeepLesson(params: {
    materialId: string;
    title: string;
    subject: string;
    summary: string;
    chunks: Array<{ title: string; content: string; keyPoint?: string }>;
    quizItems?: Array<{ question: string; options: string[]; answer: string; explanation?: string }>;
    supportProfile?: SupportProfile;
  }): DeepLesson {
    const activities: LessonActivity[] = [];
    const sp = params.supportProfile;

    // Profile flags
    const isADHDStrong = sp?.attentionSupport === 'strong';
    const isADHDGentle = sp?.attentionSupport === 'gentle';
    const isDyslexia = sp?.readingSupport === 'strong';
    const isDyscalculia = sp?.numericSupport === 'strong';
    const isLiteral = sp?.languageSupport === 'strong';
    const isAgency = sp?.agencySupport === 'strong';
    const isAudio = sp?.audioSupport === 'strong';
    const isCalmDensity = sp?.calmDensity === true;

    // Autonomy-supportive CTA language
    const startCta = isAgency ? 'Thử phần này nhé?' : 'Bắt đầu';
    const continueCta = isAgency ? 'Muốn xem tiếp không?' : 'Tiếp tục';

    const introContent = isADHDStrong
      ? `${params.summary.split('.')[0]}.`
      : isDyslexia
      ? params.summary
      : params.summary || 'Cùng RIVER khám phá và nắm vững các ý niệm cốt lõi trong tài liệu của bạn.';

    // 1. Intro
    activities.push({
      id: `mat-${params.materialId}-intro`,
      stage: 'learn',
      type: 'intro',
      interactionType: 'reading',
      title: params.title,
      badge: isAgency ? startCta : 'Khởi động bài học',
      content: introContent,
      contextSnippet: `Tài liệu gốc: ${params.title}`,
      alternativeRepresentations: isAudio ? {
        audioText: introContent,
      } : undefined,
    });

    // 2. Chunks -> Concepts & Examples
    const chunkLimit = isADHDStrong ? 4 : isADHDGentle ? 6 : 8;

    params.chunks.slice(0, chunkLimit).forEach((c, idx) => {
      // For ADHD strong: add a micro-checkpoint after every 2 concepts
      if (isADHDStrong && idx > 0 && idx % 2 === 0) {
        activities.push({
          id: `mat-${params.materialId}-checkpoint-${idx}`,
          stage: 'learn',
          type: 'context',
          interactionType: 'reading',
          title: '☑️ Điểm dừng ngắn',
          badge: '⏸ Kiểm tra tiến độ',
          content: `Bạn đã đọc qua ${idx} phần rồi. ${continueCta}`,
        });
      }

      const conceptContent = isDyslexia
        ? c.content
        : isADHDStrong
        ? (c.content.split('.').slice(0, 2).join('.') + '.')
        : c.content;

      const learnerInterests = (sp as any)?.interests || [];
      const analogy = generateInterestAnalogy(c.title || `Khái niệm ${idx + 1}`, c.content, learnerInterests);
      const steps = c.content.split('. ').filter(s => s.trim().length > 5);
      const simpleSummary = c.keyPoint || c.content.split('.')[0] || c.title;

      const activity: LessonActivity = {
        id: `mat-${params.materialId}-concept-${idx}`,
        stage: 'learn',
        type: idx === 0 ? 'concept' : 'example',
        interactionType: 'reading',
        title: c.title || `Khái niệm ${idx + 1}`,
        badge: idx === 0 ? 'Ý niệm chính' : (isADHDStrong ? `Phần ${idx + 1}` : 'Minh họa & Chi tiết'),
        content: conceptContent,
        alternativeRepresentations: {
          chunk: {
            title: c.title,
            steps: steps.length > 0 ? steps : [c.content],
          },
          example: analogy,
          simple: {
            title: 'Tóm tắt trực diện',
            summary: simpleSummary,
          },
          literal: {
            literal: c.content,
            context: `Nội dung đối chiếu từ tài liệu gốc: "${params.title}"`,
            figurative: analogy.takeaway,
          },
          diagram: {
            title: `Sơ đồ ${c.title}`,
            nodes: [
              { id: `node_${idx}_1`, label: c.title, description: 'Chủ đề phần' },
              ...steps.slice(0, 3).map((st, sIdx) => ({
                id: `node_${idx}_sub_${sIdx}`,
                label: st.length > 35 ? st.slice(0, 32) + '...' : st,
                description: st
              }))
            ]
          },
          audioText: `Chào bạn, ở phần này chúng ta cùng tìm hiểu: ${c.title}. ${c.content}. ${analogy.takeaway}`,
          ...(params.subject?.toLowerCase() === 'toán' || /[\d%+=×÷\-]/.test(c.content) ? {
            visualMath: {
              breakdown: c.title,
              steps: steps.length > 0 ? steps : [c.content],
            }
          } : {})
        },
      };

      activities.push(activity);

      // Micro checkpoint for ADHD strong after every 2 concepts
      if (isADHDStrong && (idx + 1) % 2 === 0) {
        activities.push({
          id: `mat-${params.materialId}-checkpoint-${idx}`,
          stage: 'learn',
          type: 'checkpoint',
          interactionType: 'reading',
          title: 'Nghỉ chút nhé?',
          badge: 'Tự do lựa chọn',
          content: `Bạn đã đọc xong ${idx + 1} phần rồi. Muốn xem tiếp không? Thử phần tiếp theo nhé?`,
          visualType: 'custom',
        });
      }
    });

    // 3. Quizzes -> Guided & Independent practice
    const quizLimit = isADHDStrong ? 2 : isADHDGentle ? 3 : 8;

    if (params.quizItems && params.quizItems.length > 0) {
      params.quizItems.slice(0, quizLimit).forEach((q, idx) => {
        const interactionType: QuestionInteractionType =
          isDyscalculia && params.subject?.toLowerCase() === 'toán' ? 'visualMath'
          : isDyslexia ? 'multipleChoice'
          : 'multipleChoice';

        activities.push({
          id: `mat-${params.materialId}-practice-${idx}`,
          stage: idx < 2 ? 'practice' : 'apply',
          type: idx === 0 ? 'guidedPractice' : 'independentPractice',
          interactionType,
          title: isADHDStrong ? 'Câu hỏi nhanh' : `Kiểm tra hiểu bài #${idx + 1}`,
          badge: idx === 0
            ? (isAgency ? 'Thử một câu nhé?' : 'Luyện tập có hướng dẫn')
            : (isAgency ? 'Thử thêm một câu?' : 'Thực hành độc lập'),
          content: isDyslexia
            ? 'Chọn đáp án đúng:'
            : isADHDStrong
            ? 'Một câu nhanh thôi:'
            : 'Dựa vào nội dung tài liệu vừa đọc:',
          question: {
            prompt: q.question,
            options: q.options,
            correctAnswer: q.answer,
            hints: [
              'Nhớ lại ý chính trong đoạn văn bản bạn vừa xem.',
              'Loại trừ các phương án không được đề cập trong tài liệu.',
              q.explanation || 'Hãy đọc kỹ lại đoạn khái niệm.',
            ],
            explanation: q.explanation || `Chính xác! Đáp án đúng là ${q.answer}.`,
          },
        });
      });
    } else if (params.chunks.length > 0) {
      const scaffoldLimit = isADHDStrong ? 1 : 2;
      params.chunks.slice(0, scaffoldLimit).forEach((c, idx) => {
        activities.push({
          id: `mat-${params.materialId}-scaffold-practice-${idx}`,
          stage: 'practice',
          type: idx === 0 ? 'guidedPractice' : 'independentPractice',
          interactionType: 'multipleChoice',
          title: isADHDStrong ? 'Câu hỏi nhanh' : `Thực hành nhanh #${idx + 1}`,
          badge: isAgency ? 'Thử xem nhé?' : 'Kiểm tra hiểu bài',
          content: `Về phần "${c.title}":`,
          question: {
            prompt: `Điểm trọng tâm nào sau đây phản ánh chính xác nội dung của phần "${c.title}"?`,
            options: [
              c.keyPoint || c.title,
              'Nội dung không liên quan đến bài học',
              'Thông tin phủ định hoàn toàn',
              'Chi tiết chưa được đề cập',
            ],
            correctAnswer: c.keyPoint || c.title,
            hints: [
              'Xem lại điểm cốt lõi của phần này.',
              'Chọn phương án diễn đạt trực tiếp ý chính.',
            ],
            explanation: `Chính xác! Trọng tâm của phần này là: ${c.keyPoint || c.title}.`,
          },
        });
      });
    }

    // 4. Recap
    const recapContent = isADHDStrong
      ? `Xong rồi! Bạn vừa học xong tài liệu "${params.title}". 🎉`
      : `Bạn đã hoàn thành việc tiếp thu tài liệu "${params.title}". Hãy xem lại các ý chính hoặc thử sức với các bài học liên quan nhé!`;

    activities.push({
      id: `mat-${params.materialId}-recap`,
      stage: 'review',
      type: 'recap',
      interactionType: 'reading',
      title: isADHDStrong ? '🎉 Hoàn thành!' : 'Tổng kết bài học',
      badge: isAgency ? 'Bạn đã làm được!' : 'Ghi nhớ',
      content: recapContent,
      visualType: 'custom',
      alternativeRepresentations: isAudio ? { audioText: recapContent } : undefined,
    });

    const deepLesson: DeepLesson = {
      lessonId: `mat-${params.materialId}`,
      subject: params.subject || 'Tổng hợp',
      themeId: `theme-${params.materialId}`,
      title: params.title,
      objective: isADHDStrong
        ? `Nắm được 1-2 ý chính từ tài liệu ${params.title}`
        : `Nắm vững nội dung cốt lõi của tài liệu ${params.title}`,
      estimatedMinutes: isADHDStrong
        ? Math.max(3, Math.min(8, activities.length * 1))
        : Math.max(5, Math.min(20, activities.length * 1.5)),
      tags: ['Tài liệu của bạn', 'Tự học'],
      stages: ['learn', 'practice', 'apply', 'review'],
      takeaways: params.chunks.slice(0, 3).map(c => c.keyPoint || c.title),
      activities,
      sourceMaterialId: params.materialId,
    };

    try {
      localStorage.setItem(`river_custom_lesson_${deepLesson.lessonId}`, JSON.stringify(deepLesson));
    } catch (e) {
      console.warn('Error caching custom deep lesson:', e);
    }

    return deepLesson;
  }

  public async getAdaptedExplanation(params: {
    conceptTitle: string;
    questionPrompt?: string;
    wrongAnswer?: string;
    contextSnippet?: string;
    learnerContext?: LearnerContext;
  }): Promise<AdaptedExplanation> {
    try {
      const res = await fetch('/api/lesson/adapt-explanation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params)
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.adaptedExplanation) {
          return data.adaptedExplanation;
        }
      }
    } catch (e) {
      console.warn('API adapt explanation notice, using deterministic helper:', e);
    }

    return generateAdaptedExplanation(params);
  }
}

export const lessonEngine = new LessonEngineService();
