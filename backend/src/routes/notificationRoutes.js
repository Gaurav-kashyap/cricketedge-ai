import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();
router.use(authMiddleware);

router.get("/", (_req, res) => {
  res.json([
    { id: "n1", message: "Low attendance alert for 2 players", level: "warning" },
    { id: "n2", message: "Coach uploaded weekly drills", level: "info" },
    { id: "n3", message: "Parent feedback cycle open", level: "info" }
  ]);
});

export default router;
