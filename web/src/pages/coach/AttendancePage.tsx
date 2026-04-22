import { FormEvent, useEffect, useState } from "react";
import { getPlayers, markAttendance } from "../../services/academyService";
import { AcademyPlayer } from "../../types";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";

export function AttendancePage() {
  const [players, setPlayers] = useState<AcademyPlayer[]>([]);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [status, setStatus] = useState<Record<string, "present" | "absent">>({});

  useEffect(() => { getPlayers().then(setPlayers); }, []);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await Promise.all(
      players.map((p) => markAttendance(p.id, date, status[p.id] ?? "present"))
    );
    alert("Attendance saved");
  };

  return (
    <Card title="Mark Attendance">
      <form onSubmit={onSubmit} className="space-y-4">
        <input className="rounded-md border border-slate-700 bg-slate-900 px-3 py-2" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <div className="space-y-2">
          {players.map((p) => (
            <div key={p.id} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900 p-3">
              <span>{p.name}</span>
              <select
                className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1"
                value={status[p.id] ?? "present"}
                onChange={(e) => setStatus((prev) => ({ ...prev, [p.id]: e.target.value as "present" | "absent" }))}
              >
                <option value="present">Present</option>
                <option value="absent">Absent</option>
              </select>
            </div>
          ))}
        </div>
        <Button type="submit">Save Attendance</Button>
      </form>
    </Card>
  );
}
