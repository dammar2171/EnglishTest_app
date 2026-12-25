export const SKILLS = ["reading", "listening", "writing", "speaking"] as const;
export type Skill = (typeof SKILLS)[number];

export type QuestionType =
  | "MCQ_SINGLE"
  | "REORDER_PARAGRAPHS"
  | "WRITE_FROM_DICTATION"
  | "ESSAY"
  | "READ_ALOUD";

export const SKILL_LABELS: Record<Skill, string> = {
  reading: "Reading",
  listening: "Listening",
  writing: "Writing",
  speaking: "Speaking",
};

export const TYPE_LABELS: Record<QuestionType, string> = {
  MCQ_SINGLE: "Multiple choice",
  REORDER_PARAGRAPHS: "Re-order paragraphs",
  WRITE_FROM_DICTATION: "Write from dictation",
  ESSAY: "Essay",
  READ_ALOUD: "Read aloud",
};

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  _id: string;
  examType: "PTE";
  skill: Skill;
  type: QuestionType;
  title: string;
  prompt: string;
  content?: {
    passage?: string;
    audioUrl?: string;
    text?: string;
  };
  options?: QuestionOption[];
}

export interface AttemptFeedback {
  summary?: string;
  grammar?: string[];
  vocabulary?: string[];
}

export interface Attempt {
  _id: string;
  questionId: { _id: string; title: string; prompt?: string; content?: Question["content"]; options?: QuestionOption[] } | string | null;
  skill: Skill;
  type: QuestionType;
  status: "pending" | "scored" | "failed";
  score?: number;
  maxScore?: number;
  feedback?: AttemptFeedback;
  audioUrl?: string;
  answer?: {
    optionId?: string;
    order?: string[];
    text?: string;
  };
  timeSpentSec?: number;
  createdAt: string;
}

export interface Summary {
  overall: { performance: number | null; completion: number; totalAttempts: number };
  skills: { skill: Skill; performance: number | null; completion: number; totalAttempts: number }[];
  weakSkills: Skill[];
}

export interface TrendPoint {
  date: string; // YYYY-MM-DD
  attempts: number;
  performance: number | null;
}

export interface Recommendation {
  skill: Skill;
  reason: string;
  question: { _id: string; title: string; type: QuestionType };
}
