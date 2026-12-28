import { Router } from "express";
import progressController from "../controllers/progress.controller";
import { protect } from "../middleware/authenticate";

const router = Router();

router.get("/summary",protect, progressController.getSummary);
router.get("/trend",protect, progressController.getTrend);
router.get("/recommendations",protect, progressController.getRecommendations);

export default router;