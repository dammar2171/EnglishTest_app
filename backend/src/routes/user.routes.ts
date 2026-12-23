import express from 'express';
import { protect } from '../middleware/authenticate';
import userControllers from '../controllers/user.controllers';

const router= express.Router();

router.get("/me",protect,userControllers.getProfile);

export default router;