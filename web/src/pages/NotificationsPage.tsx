import { Card } from "../components/ui/Card";

const notifications = [
  "Attendance dropped below 80% for 3 players.",
  "New practice schedule uploaded by Coach.",
  "Weekly performance reports are ready."
];

export function NotificationsPage() {
  return (
    <Card title="Notifications">
      <div className="space-y-2">
        {notifications.map((item) => (
          <div key={item} className="rounded-lg border border-slate-800 bg-slate-900 p-3 text-sm">
            {item}
          </div>
        ))}
      </div>
    </Card>
  );
}
