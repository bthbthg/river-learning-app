import { DeepLesson } from '../types';
import { MATH_LESSONS } from './lessons/mathLessons';
import { LITERATURE_LESSONS } from './lessons/literatureLessons';
import { ENGLISH_LESSONS } from './lessons/englishLessons';
import { CODE_LESSONS } from './lessons/codeLessons';

// Comprehensive Curriculum Registry aggregating all 20 Deep Lessons across 4 core subjects
export const LESSON_LIBRARY: Record<string, DeepLesson> = {
  ...MATH_LESSONS,
  ...LITERATURE_LESSONS,
  ...ENGLISH_LESSONS,
  ...CODE_LESSONS
};

/**
 * Get lesson by ID with safe fallback
 */
export function getDeepLesson(lessonId: string): DeepLesson {
  if (LESSON_LIBRARY[lessonId]) {
    return LESSON_LIBRARY[lessonId];
  }
  // Try matching prefix or default
  if (lessonId.includes('math')) return LESSON_LIBRARY['demo-math'] || LESSON_LIBRARY['math-fractions'];
  if (lessonId.includes('literature') || lessonId.includes('lit')) return LESSON_LIBRARY['demo-literature'];
  if (lessonId.includes('english') || lessonId.includes('eng')) return LESSON_LIBRARY['demo-english'];
  if (lessonId.includes('code')) return LESSON_LIBRARY['demo-code'];

  return LESSON_LIBRARY['demo-math'];
}

/**
 * List all available lessons grouped by subject
 */
export function getLessonsBySubject(subject: string): DeepLesson[] {
  return Object.values(LESSON_LIBRARY).filter(
    (l) => l.subject.toLowerCase() === subject.toLowerCase()
  );
}

/**
 * List all deep lessons
 */
export function getAllLessons(): DeepLesson[] {
  return Object.values(LESSON_LIBRARY);
}
