export const SKILLS = ["reading", "listening", "writing", "speaking"] as const;
export type Skill = (typeof SKILLS)[number];

export const QUESTION_TYPES = [
  "MCQ_SINGLE",
  "REORDER_PARAGRAPHS",
  "WRITE_FROM_DICTATION",
  "ESSAY",
  "READ_ALOUD",
] as const;
export type QuestionType = (typeof QUESTION_TYPES)[number];

export const ATTEMPT_STATUSES = ["pending", "scored", "failed"] as const;
export type AttemptStatus = (typeof ATTEMPT_STATUSES)[number];