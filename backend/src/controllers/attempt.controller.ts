import { unlink } from "node:fs/promises";
import { Request, Response } from "express";
import { z } from "zod";
import attemptService from "../services/attempt.service";
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/asynHandler";
import { sendResponse } from "../utils/sendResponse";
import {
  attemptParamsSchema,
  attemptQuerySchema,
  submitAttemptSchema,
  submitAudioSchema,
} from "../validations/attempt.validator";

const validate = <T>(schema: z.ZodType<T>, input: unknown): T => {
  const result = schema.safeParse(input);

  if (!result.success) {
    throw new ApiError(400, z.prettifyError(result.error));
  }

  return result.data;
};

const submitAnswer = asyncHandler(async (req: Request, res: Response) => {
  const body = validate(submitAttemptSchema, req.body);
  const data = await attemptService.submitAnswer(req.user!.userId, body);
  sendResponse(res, 201, "Answer submitted successfully", data);
});

const submitAudio = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    throw new ApiError(400, "Audio file is required");
  }

  try {
    const body = validate(submitAudioSchema, req.body);
    const data = await attemptService.submitAudio(req.user!.userId, body, req.file.path);
    sendResponse(res, 201, "Recording submitted successfully", data);
  } catch (error) {
    await unlink(req.file.path).catch(() => {}); // don't keep unused files
    throw error;
  }
});

const getHistory = asyncHandler(async (req: Request, res: Response) => {
  const query = validate(attemptQuerySchema, req.query);
  const data = await attemptService.getHistory(req.user!.userId, query);
  sendResponse(res, 200, "History fetched successfully", data);
});

const getAttemptById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = validate(attemptParamsSchema, req.params);
  const data = await attemptService.getAttemptById(req.user!.userId, id);
  sendResponse(res, 200, "Attempt fetched successfully", data);
});

export default { submitAnswer, submitAudio, getHistory, getAttemptById };