import type { QuestionType, Skill } from '../types/models';

export const SKILL_LABELS: Record<Skill, string> = {
  reading: 'Reading',
  listening: 'Listening',
  writing: 'Writing',
  speaking: 'Speaking',
};

export const TYPE_LABELS: Record<QuestionType, string> = {
  MCQ_SINGLE: 'Multiple choice',
  REORDER_PARAGRAPHS: 'Re-order paragraphs',
  WRITE_FROM_DICTATION: 'Write from dictation',
  ESSAY: 'Essay',
  READ_ALOUD: 'Read aloud',
};

export const SKILL_TYPES: Record<Skill, QuestionType[]> = {
  reading: ['MCQ_SINGLE', 'REORDER_PARAGRAPHS'],
  listening: ['WRITE_FROM_DICTATION'],
  writing: ['ESSAY'],
  speaking: ['READ_ALOUD'],
};

export const SKILL_DESCRIPTIONS: Record<Skill, string> = {
  reading: 'Comprehension and paragraph structure.',
  listening: 'Spoken recall and spelling precision.',
  writing: 'Structured academic argument with AI feedback.',
  speaking: 'Pacing, clarity, and vocal delivery.',
};

export const QUESTION_TIME_LIMITS_SEC: Partial<Record<QuestionType, number>> = {
  ESSAY: 20 * 60,
  MCQ_SINGLE: 2 * 60,
  REORDER_PARAGRAPHS: 5 * 60,
  WRITE_FROM_DICTATION: 3 * 60,
  READ_ALOUD: 2 * 60,
};

export function isTimeRunningLow(timeLeftSec: number, totalSec: number): boolean {
  return timeLeftSec <= Math.max(30, Math.ceil(totalSec * 0.2));
}

export function formatCountdown(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
