import {
  addDoc,
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  where
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { db, isFirebaseConfigured, storage } from "./firebase";
import { AcademyPlayer, PlayerStat } from "../types";

const PLAYERS_KEY = "crickedge_demo_players";
const STATS_KEY = "crickedge_demo_stats";
const ATTENDANCE_KEY = "crickedge_demo_attendance";

const defaultPlayers: AcademyPlayer[] = [
  { id: "p1", name: "Arjun Sharma", age: 14, role: "batsman" },
  { id: "p2", name: "Vivan Mehta", age: 13, role: "all-rounder" }
];
const defaultStats: PlayerStat[] = [
  { id: "s1", playerId: "p1", date: "2026-04-18", runs: 42, wickets: 1, attendance: "present" },
  { id: "s2", playerId: "p1", date: "2026-04-19", runs: 55, wickets: 0, attendance: "present" },
  { id: "s3", playerId: "p2", date: "2026-04-18", runs: 28, wickets: 2, attendance: "absent" }
];
type AttendanceRecord = {
  playerId: string;
  date: string;
  attendance: "present" | "absent";
};

function getDemoPlayers(): AcademyPlayer[] {
  const raw = localStorage.getItem(PLAYERS_KEY);
  if (!raw) {
    localStorage.setItem(PLAYERS_KEY, JSON.stringify(defaultPlayers));
    return defaultPlayers;
  }
  try {
    return JSON.parse(raw) as AcademyPlayer[];
  } catch {
    return defaultPlayers;
  }
}

function setDemoPlayers(players: AcademyPlayer[]) {
  localStorage.setItem(PLAYERS_KEY, JSON.stringify(players));
}

function getDemoStats(): PlayerStat[] {
  const raw = localStorage.getItem(STATS_KEY);
  if (!raw) {
    localStorage.setItem(STATS_KEY, JSON.stringify(defaultStats));
    return defaultStats;
  }
  try {
    return JSON.parse(raw) as PlayerStat[];
  } catch {
    return defaultStats;
  }
}

function setDemoStats(stats: PlayerStat[]) {
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}

function getDemoAttendance(): AttendanceRecord[] {
  const raw = localStorage.getItem(ATTENDANCE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as AttendanceRecord[];
  } catch {
    return [];
  }
}

function setDemoAttendance(attendance: AttendanceRecord[]) {
  localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(attendance));
}

export const addPlayer = async (payload: Omit<AcademyPlayer, "id">) => {
  if (!isFirebaseConfigured || !db) {
    const next = [...getDemoPlayers(), { id: crypto.randomUUID(), ...payload }];
    setDemoPlayers(next);
    return;
  }
  await addDoc(collection(db, "players"), payload);
};

export const updatePlayer = async (id: string, payload: Partial<Omit<AcademyPlayer, "id">>) => {
  if (!isFirebaseConfigured || !db) {
    const next = getDemoPlayers().map((p) => (p.id === id ? { ...p, ...payload } : p));
    setDemoPlayers(next);
    return;
  }
  await setDoc(doc(db, "players", id), payload, { merge: true });
};

export const getPlayers = async (): Promise<AcademyPlayer[]> => {
  if (!isFirebaseConfigured || !db) return getDemoPlayers();
  const snap = await getDocs(collection(db, "players"));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AcademyPlayer, "id">) }));
};

export const markAttendance = async (
  playerId: string,
  date: string,
  attendance: "present" | "absent"
) => {
  if (!isFirebaseConfigured || !db) {
    const current = getDemoAttendance().filter((item) => !(item.playerId === playerId && item.date === date));
    setDemoAttendance([...current, { playerId, date, attendance }]);
    return;
  }
  await setDoc(doc(db, "attendance", `${playerId}_${date}`), { playerId, date, attendance });
};

export const addStat = async (payload: Omit<PlayerStat, "id">) => {
  if (!isFirebaseConfigured || !db) {
    setDemoStats([...getDemoStats(), { id: crypto.randomUUID(), ...payload }]);
    return;
  }
  await addDoc(collection(db, "stats"), payload);
};

export const getPlayerStats = async (playerId: string): Promise<PlayerStat[]> => {
  if (!isFirebaseConfigured || !db) {
    return getDemoStats()
      .filter((item) => item.playerId === playerId)
      .sort((a, b) => a.date.localeCompare(b.date));
  }
  const q = query(collection(db, "stats"), where("playerId", "==", playerId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PlayerStat, "id">) }));
};

export const getDashboardSummary = async () => {
  const players = await getPlayers();
  if (!isFirebaseConfigured || !db) {
    const stats = getDemoStats();
    const attendanceRecords = getDemoAttendance();
    const present = attendanceRecords.filter((a) => a.attendance === "present").length;
    const attendancePct = attendanceRecords.length
      ? Math.round((present / attendanceRecords.length) * 100)
      : stats.length
        ? Math.round((stats.filter((s) => s.attendance === "present").length / stats.length) * 100)
        : 0;
    const totalRuns = stats.reduce((sum, item) => sum + item.runs, 0);
    return { totalPlayers: players.length, attendancePct, totalRuns };
  }
  const attendanceSnap = await getDocs(collection(db, "attendance"));
  const statsSnap = await getDocs(collection(db, "stats"));
  const attendance = attendanceSnap.docs.map((d) => d.data() as AttendanceRecord);
  const present = attendance.filter((a) => a.attendance === "present").length;
  const attendancePct = attendance.length ? Math.round((present / attendance.length) * 100) : 0;
  const totalRuns = statsSnap.docs.reduce(
    (sum, item) => sum + Number((item.data() as { runs?: number }).runs ?? 0),
    0
  );
  return { totalPlayers: players.length, attendancePct, totalRuns };
};

export const getParentDashboardData = async () => {
  const players = await getPlayers();
  const child = players[0];
  if (!child) {
    return { childName: "N/A", weeklyRuns: 0, weeklyWickets: 0, attendancePct: 0, feedback: "No player linked yet." };
  }
  const stats = await getPlayerStats(child.id);
  const weeklyRuns = stats.slice(-7).reduce((sum, s) => sum + s.runs, 0);
  const weeklyWickets = stats.slice(-7).reduce((sum, s) => sum + s.wickets, 0);
  const attendancePct = stats.length
    ? Math.round((stats.filter((s) => s.attendance === "present").length / stats.length) * 100)
    : 0;
  return {
    childName: child.name,
    weeklyRuns,
    weeklyWickets,
    attendancePct,
    feedback: child.coachFeedback ?? "Good progress. Keep training consistency."
  };
};

export const uploadAnalysisVideo = async (file: File, playerId: string) => {
  if (!isFirebaseConfigured || !storage) {
    return URL.createObjectURL(file);
  }
  const storageRef = ref(storage, `videos/${playerId}/${Date.now()}_${file.name}`);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
};

export const saveVideoAnalysis = async (payload: {
  playerId: string;
  videoUrl: string;
  overlays: { x1: number; y1: number; x2: number; y2: number }[];
  notes?: string;
}) => {
  if (!isFirebaseConfigured || !db) return;
  await addDoc(collection(db, "videoAnalyses"), {
    ...payload,
    createdAt: new Date().toISOString()
  });
};
