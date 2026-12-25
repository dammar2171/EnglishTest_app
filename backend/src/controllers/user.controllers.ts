import { Request, Response } from "express";
import { asyncHandler } from "../utils/asynHandler.js";
import userServices from "../services/user.services.js";
import { sendResponse } from "../utils/sendResponse.js";

const getProfile = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) {
    sendResponse(res, 401, "Unauthorized");
    return;
  }
  const data = await userServices.getProfile(req.user.userId);
  sendResponse(res, 200, "Profile fetched successfully", data);
});

const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) {
    sendResponse(res, 401, "Unauthorized");
    return;
  }
  const data = await userServices.updateProfile(req.user.userId, req.body);
  sendResponse(res, 200, "Profile updated successfully", data);
});

export default { getProfile, updateProfile };
