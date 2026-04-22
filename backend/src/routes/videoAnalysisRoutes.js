import { Router } from "express";
import { getAdminDb } from "../services/firebaseAdmin.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();
router.use(authMiddleware);

router.post("/", async (req, res) => {
  const { playerId, videoUrl, overlays = [], notes = "" } = req.body;
  const docRef = await getAdminDb().collection("videoAnalyses").add({
    playerId,
    videoUrl,
    overlays,
    notes,
    createdAt: new Date().toISOString()
  });
  res.status(201).json({ id: docRef.id });
});

router.get("/:playerId", async (req, res) => {
  const snap = await getAdminDb()
    .collection("videoAnalyses")
    .where("playerId", "==", req.params.playerId)
    .orderBy("createdAt", "desc")
    .get();
  res.json(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
});

export default router;
