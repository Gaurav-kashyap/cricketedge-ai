import { useEffect, useState } from "react";
import { Card } from "../../components/ui/Card";
import { getParentDashboardData } from "../../services/academyService";

export function ParentDashboardPage() {
  const [data, setData] = useState({
    childName: "N/A",
    weeklyRuns: 0,
    weeklyWickets: 0,
    attendancePct: 0,
    feedback: "No feedback yet."
  });

  useEffect(() => {
    getParentDashboardData().then(setData);
  }, []);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card title="Child Performance">
        <p>Child: <span className="text-accent">{data.childName}</span></p>
        <p>Runs this week: <span className="text-accent">{data.weeklyRuns}</span></p>
        <p>Wickets this week: <span className="text-accent">{data.weeklyWickets}</span></p>
      </Card>
      <Card title="Attendance Tracking">
        <p>Attendance percentage: <span className="text-accent">{data.attendancePct}%</span></p>
      </Card>
      <Card title="Coach Feedback">
        <p className="text-slate-300">{data.feedback}</p>
      </Card>
    </div>
  );
}
