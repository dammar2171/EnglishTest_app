import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asynHandler.js';
import authServices from '../services/auth.services.js';
import { sendResponse } from '../utils/sendResponse.js';

const registerUser = asyncHandler(async (req: Request, res: Response) => {
  const data = await authServices.registerUser(req.body);
  sendResponse(res, 201, 'User created successfully', data);
});

const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const data = await authServices.loginUser(req.body);
  sendResponse(res, 200, 'Logged in successfully', data);
});

const refreshToken = asyncHandler(async (req: Request, res: Response) => {
  const data = await authServices.refreshToken(req.body.refreshToken);
  sendResponse(res, 200, 'Tokens refreshed successfully', data);
});

const logout = asyncHandler(async (req: Request, res: Response) => {
  await authServices.logout(req.body.refreshToken);
  sendResponse(res, 200, 'Logged out successfully');
});

export default { registerUser, loginUser, refreshToken, logout };
