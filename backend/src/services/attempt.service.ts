import { AttemptModel } from "../models/attempt.model";
import { QuestionModel } from "../models/question.model";
import { ApiError } from "../utils/ApiError";
import { evaluateEssay, evaluateReadAloud } from "./ai.service";

import type {
  AttemptQuery,
  SubmitAttemptData,
  SubmitAudioData,
} from "../validations/attempt.validator";
import { scoreAnswer } from "./scoring.service";

const DAILY_ESSAY_LIMIT = 10;
const DAILY_SPEAKING_LIMIT = 10;

const findQuestion = async (id: string) => {
  const question = await QuestionModel.findById(id).select("+answerKey");

  if (!question) {
    throw new ApiError(404, "Question not found");
  }

  return question;
};

// protects your free Gemini quota
const checkEssayLimit = async (userId: string) => {
  const used = await AttemptModel.countDocuments({
    userId,
    type: "ESSAY",
    createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
  });

  if (used >= DAILY_ESSAY_LIMIT) {
    throw new ApiError(429, "Daily essay limit reached. Try again later.");
  }
};

const checkSpeakingLimit = async (userId: string) => {
  const used = await AttemptModel.countDocuments({
    userId,
    type: "READ_ALOUD",
    createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
  });

  if (used >= DAILY_SPEAKING_LIMIT) {
    throw new ApiError(429, "Daily speaking limit reached. Try again later.");
  }
};

const toWords = (text: string): string[] =>
  text.toLowerCase().match(/[a-z0-9']+/g) ?? [];

const countMatchedInOrder = (expected: string[], spoken: string[]): number => {
  let matched = 0;
  let cursor = 0;
  for (const word of spoken) {
    if (cursor >= expected.length) break;
    if (word === expected[cursor]) {
      matched += 1;
      cursor += 1;
    }
  }
  return matched;
};

const submitAnswer = async (userId: string, data: SubmitAttemptData) => {
  const question = await findQuestion(data.questionId);
  const result = scoreAnswer(question, data.answer);
  const isEssay = question.type === "ESSAY";

  if (isEssay) await checkEssayLimit(userId);

  // save first, so the answer is never lost
  const attempt = await AttemptModel.create({
    ...data,
    ...result,
    userId,
    skill: question.skill,
    type: question.type,
  });

  if (!isEssay) return attempt;

  try {
    const evaluation = await evaluateEssay(question.prompt, data.answer.text!);
    attempt.set({ ...evaluation, status: "scored" });
  } catch (error) {
    console.error("Essay evaluation failed:", error);
    attempt.set({ status: "failed" });
  }

  return attempt.save();
};

const submitAudio = async (
  userId: string,
  data: SubmitAudioData,
  audio: { url: string; mimeType: string; buffer: Buffer },
) => {
  await checkSpeakingLimit(userId);
  const question = await findQuestion(data.questionId);

  if (question.type !== "READ_ALOUD") {
    throw new ApiError(400, "This question does not accept a recording");
  }

  const referenceText = question.content?.text?.trim();
  if (!referenceText) {
    throw new ApiError(400, "This question is missing reference text");
  }

  // save first, so the recording is never lost
  const attempt = await AttemptModel.create({
    ...data,
    audioUrl: audio.url,
    userId,
    skill: question.skill,
    type: question.type,
    status: "pending",
  });

  try {
    const evaluation = await evaluateReadAloud(audio.buffer.toString("base64"), audio.mimeType);
    const transcript = evaluation.transcript.trim();
    const spokenWords = toWords(transcript);
    const expectedWords = toWords(referenceText);
    const isSilent = spokenWords.length === 0;

    const contentScore = isSilent ? 0 : countMatchedInOrder(expectedWords, spokenWords);
    const pronunciation = isSilent ? 0 : evaluation.pronunciation;
    const fluency = isSilent ? 0 : evaluation.fluency;
    const maxScore = expectedWords.length + 10;

    attempt.set({
      status: "scored",
      score: contentScore + pronunciation + fluency,
      maxScore,
      feedback: {
        transcript,
        summary: isSilent
          ? "No clear speech was detected in the recording."
          : `You matched ${contentScore} of ${expectedWords.length} words in the correct order.`,
        tips: evaluation.tips,
      },
    });
  } catch (error) {
    console.error("Read aloud evaluation failed:", error);
    attempt.set({ status: "failed" });
  }

  return attempt.save();
};

const getHistory = async (userId: string, { skill, page, limit }: AttemptQuery) => {
  const filter = { userId, ...(skill && { skill }) };

  const [attempts, total] = await Promise.all([
    AttemptModel.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("questionId", "title"),
    AttemptModel.countDocuments(filter),
  ]);

  return { attempts, page, totalPages: Math.ceil(total / limit), total };
};

const getAttemptById = async (userId: string, id: string) => {
  // userId in the filter: students can only open their own attempts
  const attempt = await AttemptModel.findOne({ _id: id, userId }).populate(
    "questionId",
    "title prompt content options",
  );

  if (!attempt) {
    throw new ApiError(404, "Attempt not found");
  }

  return attempt;
};

export default { submitAnswer, submitAudio, getHistory, getAttemptById, checkSpeakingLimit };