import { FormEvent, useEffect, useMemo, useState } from "react";
import { addStat, getPlayerStats, getPlayers } from "../../services/academyService";
import { AcademyPlayer, PlayerStat } from "../../types";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { PerformanceChart } from "../../components/charts/PerformanceChart";

export function CoachStatsPage() {
  const [players, setPlayers] = useState<AcademyPlayer[]>([]);
  const [playerId, setPlayerId] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [attendance, setAttendance] = useState<"present" | "absent">("present");
  const [history, setHistory] = useState<PlayerStat[]>([]);

  const loadPlayers = async () => {
    const next = await getPlayers();
    setPlayers(next);
    setPlayerId((prev) => prev || next[0]?.id || "");
  };

  const loadHistory = async (selectedPlayerId: string) => {
    if (!selectedPlayerId) return;
    setHistory(await getPlayerStats(selectedPlayerId));
  };

  useEffect(() => {
    loadPlayers();
  }, []);

  useEffect(() => {
    loadHistory(playerId);
  }, [playerId]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!playerId) return;
    await addStat({ playerId, date, runs, wickets, attendance });
    setRuns(0);
    setWickets(0);
    await loadHistory(playerId);
  };

  const chartData = useMemo(
    () => history.map((item) => ({ date: item.date.slice(5), runs: item.runs })),
    [history]
  );

  return (
    <div className="space-y-4">
      <Card title="Add Player Stats">
        <form className="grid gap-2 md:grid-cols-6" onSubmit={onSubmit}>
          <select
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2"
            value={playerId}
            onChange={(e) => setPlayerId(e.target.value)}
            required
          >
            {players.map((player) => (
              <option key={player.id} value={player.id}>{player.name}</option>
            ))}
          </select>
          <input className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <input className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" type="number" min={0} placeholder="Runs" value={runs} onChange={(e) => setRuns(Number(e.target.value))} />
          <input className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" type="number" min={0} placeholder="Wickets" value={wickets} onChange={(e) => setWickets(Number(e.target.value))} />
          <select className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" value={attendance} onChange={(e) => setAttendance(e.target.value as "present" | "absent")}>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
          </select>
          <Button type="submit">Save Stats</Button>
        </form>
      </Card>
      <Card title="Performance Trend">
        <PerformanceChart data={chartData} />
      </Card>
      <Card title="Recent Entries">
        <div className="space-y-2">
          {history.slice(-8).reverse().map((item) => (
            <div key={item.id} className="rounded-lg border border-slate-800 bg-slate-900 p-3 text-sm">
              {item.date} | Runs: {item.runs} | Wickets: {item.wickets} | {item.attendance}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
