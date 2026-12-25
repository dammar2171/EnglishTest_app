import type { Question } from "../models/question.model";
import type { AttemptStatus } from "../types";
import { ApiError } from "../utils/ApiError";
import { SubmitAttemptData } from "../validations/attempt.validator";
type Answer = SubmitAttemptData["answer"];

interface ScoreResult {
  status: AttemptStatus;
  score?: number;
  maxScore?: number;
}

const scored = (score: number, maxScore: number): ScoreResult => ({
  status: "scored",
  score,
  maxScore,
});

const scoreMcq = (question: Question, { optionId }: Answer) => {
  if (!question.options?.some((option) => option.id === optionId)) {
    throw new ApiError(400, "Choose one of the options");
  }

  return scored(optionId === question.answerKey?.optionId ? 1 : 0, 1);
};

// 1 mark for each pair of neighbours in the correct order
const scoreReorder = (question: Question, { order = [] }: Answer) => {
  const correct = question.answerKey?.order ?? [];

  if (
    order.length !== correct.length ||
    new Set(order).size !== correct.length ||
    !order.every((id) => correct.includes(id))
  ) {
    throw new ApiError(400, "Order every paragraph exactly once");
  }

  const pairs = order.filter(
    (id, i) => i > 0 && correct.indexOf(id) === correct.indexOf(order[i - 1]!) + 1,
  );

  return scored(pairs.length, correct.length - 1);
};

const toWords = (text: string): string[] =>
  text.toLowerCase().match(/[a-z0-9']+/g) ?? [];

// 1 mark for each correct word
const scoreDictation = (question: Question, { text = "" }: Answer) => {
  const expected = toWords(question.answerKey?.text ?? "");
  const remaining = toWords(text);

  const matched = expected.filter((word) => {
    const index = remaining.indexOf(word);
    if (index === -1) return false;
    remaining.splice(index, 1); // each typed word counts once
    return true;
  });

  return scored(matched.length, expected.length);
};

export const scoreAnswer = (question: Question, answer: Answer): ScoreResult => {
  switch (question.type) {
    case "MCQ_SINGLE":
      return scoreMcq(question, answer);
    case "REORDER_PARAGRAPHS":
      return scoreReorder(question, answer);
    case "WRITE_FROM_DICTATION":
      return scoreDictation(question, answer);
    case "ESSAY":
      if (!answer.text) throw new ApiError(400, "Essay text is required");
      return { status: "pending" }; // AI scoring comes in Phase 6
    case "READ_ALOUD":
      throw new ApiError(400, "Send a recording to /api/attempts/audio");
  }
};