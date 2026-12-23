import type { CustomJwtPayload } from '../utils/jwt.js';

declare global {
  namespace Express {
    interface Request {
      user?: CustomJwtPayload;
    }
  }
}

export {};
