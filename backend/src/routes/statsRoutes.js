import { Router } from "express";
import { getAdminDb } from "../services/firebaseAdmin.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();
router.use(authMiddleware);

router.post("/", async (req, res) => {
  const { playerId, date, runs, wickets, attendance } = req.body;
  const docRef = await getAdminDb().collection("stats").add({
    playerId,
    date,
    runs: Number(runs ?? 0),
    wickets: Number(wickets ?? 0),
    attendance: attendance ?? "present"
  });
  res.status(201).json({ id: docRef.id });
});

router.get("/dashboard/summary/all", async (_req, res) => {
  const [playersSnap, attendanceSnap, statsSnap] = await Promise.all([
    getAdminDb().collection("players").get(),
    getAdminDb().collection("attendance").get(),
    getAdminDb().collection("stats").get()
  ]);
  const attendanceDocs = attendanceSnap.docs.map((d) => d.data());
  const present = attendanceDocs.filter((a) => a.attendance === "present").length;
  const attendancePct = attendanceDocs.length
    ? Math.round((present / attendanceDocs.length) * 100)
    : 0;

  const stats = statsSnap.docs.map((d) => d.data());
  const totalRuns = stats.reduce((sum, s) => sum + Number(s.runs ?? 0), 0);

  res.json({
    totalPlayers: playersSnap.size,
    attendancePct,
    totalRuns
  });
});

router.get("/:playerId", async (req, res) => {
  const snap = await getAdminDb()
    .collection("stats")
    .where("playerId", "==", req.params.playerId)
    .orderBy("date", "asc")
    .get();
  const stats = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  res.json(stats);
});

export default router;
