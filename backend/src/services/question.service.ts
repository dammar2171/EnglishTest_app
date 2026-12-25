import { isValidObjectId } from "mongoose";
import { QuestionModel } from "../models/question.model";
import type { QuestionType, Skill } from "../types";
import { ApiError } from "../utils/ApiError";

// answerKey is select: false in the model, so it is never returned
const getQuestions = (filter: { skill?: Skill; type?: QuestionType }) =>
  QuestionModel.find({ examType: "PTE", ...filter }).sort({ type: 1, title: 1 });

const getQuestionById = async (id: string) => {
  const question = isValidObjectId(id) ? await QuestionModel.findById(id) : null;

  if (!question) {
    throw new ApiError(404, "Question not found");
  }

  return question;
};

export default { getQuestions, getQuestionById };