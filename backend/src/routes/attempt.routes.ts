import { Router } from "express";
import attemptController from "../controllers/attempt.controller";
import { protect } from "../middleware/authenticate";
import { uploadAudio } from "../utils/upload";
import { asyncHandler } from "../utils/asynHandler";
import attemptService from "../services/attempt.service";

const router = Router();

const enforceSpeakingLimit = asyncHandler(async (req, _res, next) => {
  await attemptService.checkSpeakingLimit(req.user!.userId);
  next();
});

router.post("/", protect, attemptController.submitAnswer);
router.post("/audio", protect, enforceSpeakingLimit, ...uploadAudio, attemptController.submitAudio);
router.get("/", protect, attemptController.getHistory);
router.get("/:id", protect, attemptController.getAttemptById);

export default router;