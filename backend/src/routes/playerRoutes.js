import { Router } from "express";
import { getAdminDb } from "../services/firebaseAdmin.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();
router.use(authMiddleware);

router.get("/", async (_req, res) => {
  const snap = await getAdminDb().collection("players").get();
  const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  res.json(data);
});

router.post("/", async (req, res) => {
  const docRef = await getAdminDb().collection("players").add(req.body);
  res.status(201).json({ id: docRef.id });
});

router.put("/:id", async (req, res) => {
  await getAdminDb().collection("players").doc(req.params.id).set(req.body, { merge: true });
  res.json({ message: "Player updated" });
});

export default router;
