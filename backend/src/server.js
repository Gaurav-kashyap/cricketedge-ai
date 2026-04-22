import "dotenv/config";
import express from "express";
import cors from "cors";
import playerRoutes from "./routes/playerRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import insightRoutes from "./routes/insightRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";
import videoAnalysisRoutes from "./routes/videoAnalysisRoutes.js";
import { isFirebaseReady } from "./services/firebaseAdmin.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) =>
  res.json({ status: "ok", service: "crickedge-api", firebaseReady: isFirebaseReady() })
);
app.use("/api/players", playerRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/insights", insightRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/video-analyses", videoAnalysisRoutes);

const basePort = Number(process.env.PORT || 4010);

function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`CrickEdge API running on http://localhost:${port}`);
  });

  server.on("error", (error) => {
    if (error?.code === "EADDRINUSE") {
      const nextPort = port + 1;
      console.warn(`[CrickEdge API] Port ${port} is in use. Trying ${nextPort}...`);
      startServer(nextPort);
      return;
    }
    throw error;
  });
}

startServer(basePort);
