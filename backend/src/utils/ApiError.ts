import { AppError } from './AppError.js';

export class ApiError extends AppError {
  public details?: unknown;

  constructor(statusCode: number, message: string, details?: unknown) {
    super(statusCode, message);
    this.name = 'ApiError';
    this.details = details;
  }
}
