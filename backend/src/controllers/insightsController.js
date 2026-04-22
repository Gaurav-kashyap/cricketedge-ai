import { getAdminDb } from "../services/firebaseAdmin.js";

function computeInsight(stats) {
  if (stats.length < 2) return "Need more data";
  const half = Math.floor(stats.length / 2);
  const first = stats.slice(0, half);
  const second = stats.slice(half);
  const avg = (arr) => arr.reduce((sum, item) => sum + item.runs, 0) / arr.length;
  const firstAvg = avg(first);
  const secondAvg = avg(second);
  const attendanceRate =
    stats.filter((s) => s.attendance === "present").length / stats.length;

  if (attendanceRate < 0.75) return "Low attendance";
  if (secondAvg > firstAvg) return "Performance improving";
  return "Stable form";
}

export async function getPlayerInsights(req, res) {
  try {
    const { playerId } = req.params;
    const snap = await getAdminDb()
      .collection("stats")
      .where("playerId", "==", playerId)
      .orderBy("date", "asc")
      .get();

    const stats = snap.docs.map((doc) => doc.data());
    const insight = computeInsight(stats);
    return res.json({ playerId, insight, sampleSize: stats.length });
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch insights", error: error.message });
  }
}
