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