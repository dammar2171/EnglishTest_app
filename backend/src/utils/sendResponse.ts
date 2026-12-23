import type { Response } from 'express';
import type { ApiResponse } from '../types/api.types.js';

export const sendResponse = <T>(
  res: Response,
  statusCode: number,
  message: string,
  data?: T,
  details?: unknown
): void => {
  const response: ApiResponse<T> = { success: true, message, data, details };
  res.status(statusCode).json(response);
};
