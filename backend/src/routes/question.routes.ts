import express from 'express';
import questionController from "../controllers/question.controller";
import { protect } from '../middleware/authenticate';

const router = express.Router();

router.get("/", protect,questionController.getQuestions);
router.get("/:id", protect,questionController.getQuestionById);

export default router;