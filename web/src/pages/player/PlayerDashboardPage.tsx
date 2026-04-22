import { useEffect, useMemo, useState } from "react";
import { Card } from "../../components/ui/Card";
import { getPlayerStats, getPlayers } from "../../services/academyService";
import { PlayerStat } from "../../types";
import { PerformanceChart } from "../../components/charts/PerformanceChart";

export function PlayerDashboardPage() {
  const [stats, setStats] = useState<PlayerStat[]>([]);

  useEffect(() => {
    const load = async () => {
      const players = await getPlayers();
      if (!players[0]) return;
      setStats(await getPlayerStats(players[0].id));
    };
    load();
  }, []);

  const avgRuns = useMemo(
    () => (stats.length ? Math.round(stats.reduce((sum, s) => sum + s.runs, 0) / stats.length) : 0),
    [stats]
  );
  const attendancePct = useMemo(
    () => (stats.length ? Math.round((stats.filter((s) => s.attendance === "present").length / stats.length) * 100) : 0),
    [stats]
  );
  const chartData = useMemo(
    () => stats.map((item) => ({ date: item.date.slice(5), runs: item.runs })),
    [stats]
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Your Performance"><p>Average runs: <span className="text-accent">{avgRuns}</span></p></Card>
        <Card title="Attendance"><p>Monthly attendance: <span className="text-accent">{attendancePct}%</span></p></Card>
        <Card title="AI Insight"><p className="text-accent">{attendancePct < 75 ? "Low attendance" : "Performance improving"}</p></Card>
      </div>
      <Card title="Runs Trend">
        <PerformanceChart data={chartData} />
      </Card>
    </div>
  );
}
