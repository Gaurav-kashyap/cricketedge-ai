import { Router } from "express";
import { getAdminDb } from "../services/firebaseAdmin.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();
router.use(authMiddleware);

router.post("/", async (req, res) => {
  const { playerId, date, attendance } = req.body;
  await getAdminDb().collection("attendance").doc(`${playerId}_${date}`).set({
    playerId,
    date,
    attendance
  });
  res.status(201).json({ message: "Attendance saved" });
});

router.get("/:playerId", async (req, res) => {
  const snap = await getAdminDb()
    .collection("attendance")
    .where("playerId", "==", req.params.playerId)
    .get();
  const records = snap.docs.map((doc) => doc.data());
  const present = records.filter((r) => r.attendance === "present").length;
  const percentage = records.length ? Math.round((present / records.length) * 100) : 0;
  res.json({ records, percentage });
});

export default router;
