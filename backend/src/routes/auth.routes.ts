import express from 'express';
import { validate } from '../middleware/validate.js';
import {
  loginSchema,
  logoutSchema,
  refreshTokenSchema,
  registerSchema,
} from '../validations/auth.validation.js';
import authControllers from '../controllers/auth.controllers.js';

const router = express.Router();

router.post('/register', validate(registerSchema), authControllers.registerUser);
router.post('/login', validate(loginSchema), authControllers.loginUser);
router.post('/refresh', validate(refreshTokenSchema), authControllers.refreshToken);
router.post('/logout', validate(logoutSchema), authControllers.logout);

export default router;
