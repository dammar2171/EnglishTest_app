import { Router } from "express";
import attemptController from "../controllers/attempt.controller";
import { protect } from "../middleware/authenticate";
import { uploadAudio } from "../utils/upload";

const router = Router();


router.post("/", protect,attemptController.submitAnswer);
router.post("/audio",uploadAudio, protect,uploadAudio, attemptController.submitAudio);
router.get("/", protect, attemptController.getHistory);
router.get("/:id", protect, attemptController.getAttemptById);

export default router;