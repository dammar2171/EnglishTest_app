import { AttemptModel } from "../models/attempt.model";
import { QuestionModel } from "../models/question.model";
import { ApiError } from "../utils/ApiError";
import type {
  AttemptQuery,
  SubmitAttemptData,
  SubmitAudioData,
} from "../validations/attempt.validator";
import { scoreAnswer } from "./scoring.service";

const findQuestion = async (id: string) => {
  const question = await QuestionModel.findById(id).select("+answerKey");

  if (!question) {
    throw new ApiError(404, "Question not found");
  }

  return question;
};

const submitAnswer = async (userId: string, data: SubmitAttemptData) => {
  const question = await findQuestion(data.questionId);
  const result = scoreAnswer(question, data.answer);

  return AttemptModel.create({
    ...data,
    ...result,
    userId,
    skill: question.skill,
    type: question.type,
  });
};

const submitAudio = async (userId: string, data: SubmitAudioData, audioUrl: string) => {
  const question = await findQuestion(data.questionId);

  if (question.type !== "READ_ALOUD") {
    throw new ApiError(400, "This question does not accept a recording");
  }

  return AttemptModel.create({
    ...data,
    audioUrl,
    userId,
    skill: question.skill,
    type: question.type,
    status: "pending",
  });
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

export default { submitAnswer, submitAudio, getHistory, getAttemptById };