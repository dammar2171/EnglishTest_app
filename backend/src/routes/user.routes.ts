import express from 'express';
import { protect } from '../middleware/authenticate.js';
import { validate } from '../middleware/validate.js';
import userControllers from '../controllers/user.controllers.js';
import { updateProfileSchema } from '../validations/user.validation.js';

const router = express.Router();

router.get('/me', protect, userControllers.getProfile);
router.patch('/me', protect, validate(updateProfileSchema), userControllers.updateProfile);

export default router;
