import { Request, Response } from "express";
import questionService from "../services/question.service";
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/asynHandler";
import { sendResponse } from "../utils/sendResponse";
import { questionQuerySchema } from "../validations/question.validator";

const getQuestions = asyncHandler(async (req: Request, res: Response) => {
  // ignore empty values such as ?skill=&type=
  const filled = Object.fromEntries(
    Object.entries(req.query).filter(([, value]) => value !== ""),
  );
  const query = questionQuerySchema.safeParse(filled);

  if (!query.success) {
    throw new ApiError(400, "Invalid skill or type");
  }

  const data = await questionService.getQuestions(query.data);
  sendResponse(res, 200, "Questions fetched successfully", data);
});

const getQuestionById = asyncHandler(async (req: Request, res: Response) => {
  const data = await questionService.getQuestionById(String(req.params.id));
  sendResponse(res, 200, "Question fetched successfully", data);
});

export default { getQuestions, getQuestionById };