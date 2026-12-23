import { db } from '../lib/firebase';
import { collection, addDoc, getDocs, query, where, orderBy, limit, serverTimestamp } from 'firebase/firestore';
import { skillsService } from './SkillsService';
import { differenceInDays, startOfDay, format } from 'date-fns';

export interface LearningSessionRecord {
  id: string;
  userId?: string;
  lessonId: string;
  lessonTitle: string;
  subject: string;
  durationMinutes: number;
  completedAt: number; // timestamp in ms
  totalSteps: number;
  representationUsed?: string;
  paceFeedback?: string;
  scorePercent?: number;
}

export interface DayActivity {
  dateStr: string; // YYYY-MM-DD
  dayLabel: string; // T2, T3...
  dayName: string; // Thứ Hai, Thứ Ba...
  displayDate: string; // 18 Tháng 10
  minutes: number;
  sessions: number;
  subjects: string[];
  level: 0 | 1 | 2 | 3; // 0 = none, 1 = light (1-10m), 2 = med (11-25m), 3 = high (>25m)
  hasStar?: boolean;
}

const SESSIONS_STORAGE_KEY = 'river_learning_sessions';
const MOJIBAKE_PATTERN = /(?:\u00C3[\u0020-\u00BF\u0080-\u009F]|\u00C4[\u0080-\u00BF]|\u00E1\u00BB[\u0080-\u00BF]|\u00E1\u00BA[\u0080-\u00BF]|\u00E2\u20AC[\u0080-\u00BF]|\u00EF\u00BF\u00BD|\uFFFD)/;

class ProgressManager {
  private sessions: LearningSessionRecord[] = [];
  private listeners: Array<() => void> = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const raw = localStorage.getItem(SESSIONS_STORAGE_KEY);
      if (raw) {
        if (MOJIBAKE_PATTERN.test(raw)) {
          localStorage.removeItem(SESSIONS_STORAGE_KEY);
          this.sessions = [];
        } else {
          this.sessions = JSON.parse(raw);
        }
      }
    } catch {
      this.sessions = [];
    }
  }

  private persist() {
    try {
      localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(this.sessions));
      this.notify();
    } catch (e) {
      console.warn('Error persisting learning sessions:', e);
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

  // --- RECORD REAL LESSON COMPLETION ---
  public async recordLessonSession(params: {
    userId?: string;
    lessonId: string;
    lessonTitle: string;
    subject: string;
    durationMinutes: number;
    totalSteps: number;
    representationUsed?: string;
    paceFeedback?: string;
    scorePercent?: number;
  }): Promise<LearningSessionRecord> {
    const session: LearningSessionRecord = {
      id: `sess_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      userId: params.userId,
      lessonId: params.lessonId,
      lessonTitle: params.lessonTitle || 'Bài học RIVER',
      subject: params.subject || 'Tổng hợp',
      durationMinutes: Math.max(1, params.durationMinutes || 5),
      completedAt: Date.now(),
      totalSteps: Math.max(1, params.totalSteps || 4),
      representationUsed: params.representationUsed || 'standard',
      paceFeedback: params.paceFeedback,
      scorePercent: params.scorePercent ?? 100,
    };

    // 1. Update in-memory & local storage
    this.sessions.unshift(session);
    if (this.sessions.length > 100) {
      this.sessions = this.sessions.slice(0, 100);
    }
    this.persist();

    // 2. Update Skills Service
    try {
      skillsService.recordLessonCompletion(params.lessonId, params.subject);
    } catch (e) {
      console.warn('Could not update skills mastery:', e);
    }

    // 3. Sync to Firestore if user is authenticated
    if (params.userId) {
      try {
        await addDoc(collection(db, 'learningSessions'), {
          userId: params.userId,
          lessonId: params.lessonId,
          lessonTitle: params.lessonTitle,
          subject: params.subject,
          durationMinutes: session.durationMinutes,
          completedAt: serverTimestamp(),
          totalSteps: session.totalSteps,
          representationUsed: session.representationUsed,
          ...(session.paceFeedback ? { paceFeedback: session.paceFeedback } : {}),
          ...(session.scorePercent !== undefined ? { scorePercent: session.scorePercent } : {})
        });

        await addDoc(collection(db, 'rewardEvents'), {
          userId: params.userId,
          amount: 3,
          type: 'lesson_completion',
          lessonId: params.lessonId,
          createdAt: serverTimestamp()
        });
      } catch (err) {
        console.warn('Firestore session sync notice:', err);
      }
    }

    return session;
  }

  // --- FETCH RECENT SESSIONS ---
  public async getRecentSessions(userId?: string, count: number = 20): Promise<LearningSessionRecord[]> {
    if (userId) {
      try {
        const q = query(
          collection(db, 'learningSessions'),
          where('userId', '==', userId),
          orderBy('completedAt', 'desc'),
          limit(count)
        );
        const snap = await getDocs(q);
        if (!snap.empty) {
          const remoteSessions: LearningSessionRecord[] = [];
          snap.forEach(docSnap => {
            const d = docSnap.data();
            remoteSessions.push({
              id: docSnap.id,
              userId: d.userId,
              lessonId: d.lessonId || 'demo-math',
              lessonTitle: d.lessonTitle || 'Bài học hoàn thành',
              subject: d.subject || 'Tổng hợp',
              durationMinutes: d.durationMinutes || 10,
              completedAt: d.completedAt ? (d.completedAt.toMillis ? d.completedAt.toMillis() : (d.completedAt.seconds * 1000)) : Date.now(),
              totalSteps: d.totalSteps || 4,
              representationUsed: d.representationUsed,
              paceFeedback: d.paceFeedback,
              scorePercent: d.scorePercent ?? 100,
            });
          });
          const seen = new Set<string>();
          const merged: LearningSessionRecord[] = [];
          for (const s of remoteSessions) {
            seen.add(s.id);
            merged.push(s);
          }
          for (const s of this.sessions) {
            if (!seen.has(s.id)) {
              merged.push(s);
            }
          }
          this.sessions = merged;
          this.persist();
          return merged.slice(0, count);
        }
      } catch (e) {
        console.warn('Error fetching Firestore learning sessions:', e);
      }
    }

    return this.sessions.slice(0, count);
  }

  // --- REAL STREAK CALCULATION ---
  public calculateStreak(): number {
    if (this.sessions.length === 0) {
      return 0;
    }

    const uniqueDates = Array.from(
      new Set(this.sessions.map(s => startOfDay(new Date(s.completedAt)).getTime()))
    ).sort((a, b) => b - a).map(t => new Date(t));

    if (uniqueDates.length === 0) return 0;

    const today = startOfDay(new Date());
    const daysSinceLast = differenceInDays(today, uniqueDates[0]);

    if (daysSinceLast > 1) {
      return 0;
    }

    let streak = 1;
    for (let i = 1; i < uniqueDates.length; i++) {
      const diff = differenceInDays(uniqueDates[i - 1], uniqueDates[i]);
      if (diff === 1) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }

  // --- WEEKLY DATA FOR RHYTHM SCREEN ---
  public getWeeklyData(): DayActivity[] {
    const dayLabels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    const dayNames = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
    
    const today = new Date();
    const currentDayOfWeek = today.getDay();
    const distanceToMonday = currentDayOfWeek === 0 ? -6 : 1 - currentDayOfWeek;
    const monday = new Date(today);
    monday.setDate(today.getDate() + distanceToMonday);
    monday.setHours(0, 0, 0, 0);

    const weekDays: DayActivity[] = [];

    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const dateStr = format(d, 'yyyy-MM-dd');
      const displayDate = `${d.getDate()} Tháng ${d.getMonth() + 1}`;

      const daySessions = this.sessions.filter(s => {
        const sDate = new Date(s.completedAt);
        return format(sDate, 'yyyy-MM-dd') === dateStr;
      });

      const totalMinutes = daySessions.reduce((acc, curr) => acc + curr.durationMinutes, 0);
      const subjects = Array.from(new Set(daySessions.map(s => s.subject)));
      
      let level: 0 | 1 | 2 | 3 = 0;
      if (totalMinutes > 25) level = 3;
      else if (totalMinutes >= 11) level = 2;
      else if (totalMinutes >= 1) level = 1;

      weekDays.push({
        dateStr,
        dayLabel: dayLabels[i],
        dayName: dayNames[i],
        displayDate,
        minutes: totalMinutes,
        sessions: daySessions.length,
        subjects,
        level,
        hasStar: totalMinutes >= 20,
      });
    }

    return weekDays;
  }

  // --- MONTHLY HEATMAP GRID ---
  public getMonthlyHeatmap(targetYear?: number, targetMonth?: number): DayActivity[] {
    const now = new Date();
    const year = targetYear ?? now.getFullYear();
    const month = targetMonth ?? now.getMonth();

    const lastDayOfMonth = new Date(year, month + 1, 0);
    const daysInMonth = lastDayOfMonth.getDate();
    const result: DayActivity[] = [];

    const dayLabels = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    const dayNames = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(year, month, day);
      const dateStr = format(d, 'yyyy-MM-dd');
      const displayDate = `${day} Tháng ${month + 1}`;

      const daySessions = this.sessions.filter(s => {
        const sDate = new Date(s.completedAt);
        return format(sDate, 'yyyy-MM-dd') === dateStr;
      });

      const totalMinutes = daySessions.reduce((acc, curr) => acc + curr.durationMinutes, 0);
      const subjects = Array.from(new Set(daySessions.map(s => s.subject)));

      let level: 0 | 1 | 2 | 3 = 0;
      if (totalMinutes > 25) level = 3;
      else if (totalMinutes >= 11) level = 2;
      else if (totalMinutes >= 1) level = 1;

      result.push({
        dateStr,
        dayLabel: dayLabels[d.getDay()],
        dayName: dayNames[d.getDay()],
        displayDate,
        minutes: totalMinutes,
        sessions: daySessions.length,
        subjects,
        level,
        hasStar: totalMinutes >= 20,
      });
    }

    return result;
  }

  // --- TOTAL STATS ---
  public getTotalStats(): { totalMinutes: number; totalSessions: number; subjectsLearned: string[] } {
    const totalMinutes = this.sessions.reduce((acc, curr) => acc + curr.durationMinutes, 0);
    const subjectsLearned = Array.from(new Set(this.sessions.map(s => s.subject)));
    return {
      totalMinutes,
      totalSessions: this.sessions.length,
      subjectsLearned,
    };
  }
}

export const progressService = new ProgressManager();
