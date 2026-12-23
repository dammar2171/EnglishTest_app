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

export default { registerUser, loginUser };
