import { Request, Response } from "express";
import progressService from "../services/progress.service";
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/asynHandler";
import { sendResponse } from "../utils/sendResponse";
import { trendQuerySchema } from "../validations/progress.validator";

const getSummary = asyncHandler(async (req: Request, res: Response) => {
  const data = await progressService.getSummary(req.user!.userId);
  sendResponse(res, 200, "Summary fetched successfully", data);
});

const getTrend = asyncHandler(async (req: Request, res: Response) => {
  const query = trendQuerySchema.safeParse(req.query);

  if (!query.success) {
    throw new ApiError(400, "days must be a number from 1 to 90");
  }

  const data = await progressService.getTrend(req.user!.userId, query.data.days);
  sendResponse(res, 200, "Trend fetched successfully", data);
});

const getRecommendations = asyncHandler(async (req: Request, res: Response) => {
  const data = await progressService.getRecommendations(req.user!.userId);
  sendResponse(res, 200, "Recommendations fetched successfully", data);
});

export default { getSummary, getTrend, getRecommendations };