import { LEVELS } from './curriculumLevels';
import { LESSONS_PART_1 } from './lessonsPart1';
import { LESSONS_PART_2 } from './lessonsPart2';
import type { Lesson, Level } from '../types';

export const ALL_LEVELS: Level[] = LEVELS;
export const ALL_LESSONS: Lesson[] = [...LESSONS_PART_1, ...LESSONS_PART_2];

export function getLevelById(levelId: number): Level | undefined {
  return ALL_LEVELS.find((l) => l.id === levelId);
}

export function getLessonsByLevel(levelId: number): Lesson[] {
  return ALL_LESSONS.filter((l) => l.levelId === levelId).sort((a, b) => a.order - b.order);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === lessonId);
}

export function getLessonsByTopic(topic: string): Lesson[] {
  const lower = topic.toLowerCase();
  return ALL_LESSONS.filter(
    (l) =>
      l.topicTag.toLowerCase().includes(lower) ||
      l.title.toLowerCase().includes(lower) ||
      lower.includes(l.topicTag.toLowerCase())
  );
}
