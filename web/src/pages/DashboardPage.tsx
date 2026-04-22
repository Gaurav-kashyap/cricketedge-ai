import { useEffect, useMemo, useState } from "react";
import { Card } from "../components/ui/Card";
import { PerformanceChart } from "../components/charts/PerformanceChart";
import { getDashboardSummary } from "../services/academyService";

export function DashboardPage() {
  const [summary, setSummary] = useState({ totalPlayers: 0, attendancePct: 0, totalRuns: 0 });

  useEffect(() => {
    getDashboardSummary().then(setSummary);
  }, []);

  const chartData = useMemo(
    () => [
      { date: "Mon", runs: 32 },
      { date: "Tue", runs: 28 },
      { date: "Wed", runs: 45 },
      { date: "Thu", runs: 52 },
      { date: "Fri", runs: 47 }
    ],
    []
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Total Players"><p className="text-3xl font-bold text-accent">{summary.totalPlayers}</p></Card>
        <Card title="Attendance"><p className="text-3xl font-bold text-accent">{summary.attendancePct}%</p></Card>
        <Card title="Total Runs"><p className="text-lg text-accent">{summary.totalRuns}</p></Card>
      </div>
      <Card title="Progress Tracking">
        <PerformanceChart data={chartData} />
      </Card>
    </div>
  );
}
