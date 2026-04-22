import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getPlayerInsights } from "../controllers/insightsController.js";

const router = Router();
router.use(authMiddleware);

router.get("/:playerId", getPlayerInsights);

export default router;
