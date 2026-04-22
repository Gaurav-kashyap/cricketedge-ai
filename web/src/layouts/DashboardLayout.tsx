import { ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
        <div>
          <h1 className="text-xl font-bold text-accent">CrickEdge AI</h1>
          <p className="text-sm text-slate-400">Sports-tech academy operating system</p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span>{user?.displayName}</span>
          <button
            className="rounded-md border border-slate-700 px-3 py-1"
            onClick={async () => {
              await logout();
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-4 p-6">
        <aside className="col-span-12 rounded-xl border border-slate-800 bg-slate-900 p-4 md:col-span-3">
          <nav className="flex flex-col gap-2 text-sm">
            <Link to="/">Dashboard</Link>
            <Link to="/players">Player Management</Link>
            <Link to="/stats">Stats Entry</Link>
            <Link to="/attendance">Attendance</Link>
            <Link to="/video-analysis">Video Analysis</Link>
            <Link to="/notifications">Notifications</Link>
          </nav>
        </aside>
        <main className="col-span-12 md:col-span-9">{children}</main>
      </div>
    </div>
  );
}
