export const SKILLS = ['reading', 'listening', 'writing', 'speaking'] as const;
export type Skill = (typeof SKILLS)[number];

export const QUESTION_TYPES = [
  'MCQ_SINGLE',
  'REORDER_PARAGRAPHS',
  'WRITE_FROM_DICTATION',
  'ESSAY',
  'READ_ALOUD',
] as const;
export type QuestionType = (typeof QUESTION_TYPES)[number];

export type AttemptStatus = 'pending' | 'scored' | 'failed';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student';
  createdAt?: string;
  updatedAt?: string;
}

export interface Tokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthData extends Tokens {
  user: User;
}

export interface QuestionOption {
  id: string;
  text: string;
}

export interface QuestionContent {
  passage?: string;
  audioUrl?: string;
  text?: string;
}

export interface Question {
  _id: string;
  examType: 'PTE';
  skill: Skill;
  type: QuestionType;
  title: string;
  prompt: string;
  content?: QuestionContent;
  options?: QuestionOption[];
}

export interface AttemptFeedback {
  summary?: string;
  grammar?: string[];
  vocabulary?: string[];
  transcript?: string;
  tips?: string[];
}

export interface AttemptQuestion {
  _id: string;
  title: string;
  prompt?: string;
  content?: QuestionContent;
  options?: QuestionOption[];
}

export interface AttemptAnswer {
  optionId?: string;
  order?: string[];
  text?: string;
}

export interface Attempt {
  _id: string;
  questionId: AttemptQuestion | string | null;
  skill: Skill;
  type: QuestionType;
  status: AttemptStatus;
  score?: number;
  maxScore?: number;
  feedback?: AttemptFeedback;
  audioUrl?: string;
  answer?: AttemptAnswer;
  timeSpentSec?: number;
  createdAt: string;
}

export interface AttemptHistoryPage {
  attempts: Attempt[];
  page: number;
  totalPages: number;
  total: number;
}

export interface Summary {
  overall: {
    performance: number | null;
    completion: number;
    totalAttempts: number;
  };
  skills: {
    skill: Skill;
    performance: number | null;
    completion: number;
    totalAttempts: number;
  }[];
  weakSkills: Skill[];
}

export interface TrendPoint {
  date: string;
  attempts: number;
  performance: number | null;
}

export interface Recommendation {
  skill: Skill;
  reason: string;
  question: {
    _id: string;
    title: string;
    type: QuestionType;
  };
}
