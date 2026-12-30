export interface ApiResponse<T = null> {
  success: boolean;
  message: string;
  data?: T;
  details?: unknown;
}

export interface ValidationIssue {
  field: string;
  message: string;
}

export interface ValidationErrorResponse {
  status: 'fail';
  message: string;
  errors: ValidationIssue[];
}
