import { BookOpen, Headphones, Mic, PenLine, type LucideIcon } from "lucide-react";
import type { QuestionType, Skill } from "@/types/progress";

export const SKILL_INFO: Record<Skill, { label: string; icon: LucideIcon }> = {
  reading: { label: "Reading", icon: BookOpen },
  listening: { label: "Listening", icon: Headphones },
  writing: { label: "Writing", icon: PenLine },
  speaking: { label: "Speaking", icon: Mic },
};

export const TYPE_LABELS: Record<QuestionType, string> = {
  MCQ_SINGLE: "Multiple choice",
  REORDER_PARAGRAPHS: "Re-order paragraphs",
  WRITE_FROM_DICTATION: "Write from dictation",
  ESSAY: "Essay",
  READ_ALOUD: "Read aloud",
};

export const QUESTION_TIME_LIMITS_SEC: Partial<Record<QuestionType, number>> = {
  ESSAY: 20 * 60,
  MCQ_SINGLE: 2 * 60,
  REORDER_PARAGRAPHS: 5 * 60,
  WRITE_FROM_DICTATION: 3 * 60,
  READ_ALOUD: 2 * 60,
};

export function isTimeRunningLow(timeLeftSec: number, totalSec: number) {
  return timeLeftSec <= Math.max(30, Math.ceil(totalSec * 0.2));
}

export function formatCountdown(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}