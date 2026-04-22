import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { LoginPage } from "./pages/auth/LoginPage";
import { SignupPage } from "./pages/auth/SignupPage";
import { DashboardPage } from "./pages/DashboardPage";
import { PlayerManagementPage } from "./pages/coach/PlayerManagementPage";
import { AttendancePage } from "./pages/coach/AttendancePage";
import { VideoAnalysisPage } from "./pages/coach/VideoAnalysisPage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { ParentDashboardPage } from "./pages/parent/ParentDashboardPage";
import { PlayerDashboardPage } from "./pages/player/PlayerDashboardPage";
import { CoachStatsPage } from "./pages/coach/CoachStatsPage";

function RoleHome() {
  const { user } = useAuth();
  if (user?.role === "parent") return <ParentDashboardPage />;
  if (user?.role === "player") return <PlayerDashboardPage />;
  return <DashboardPage />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <RoleHome />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/players"
        element={
          <ProtectedRoute roles={["coach"]}>
            <DashboardLayout>
              <PlayerManagementPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/stats"
        element={
          <ProtectedRoute roles={["coach"]}>
            <DashboardLayout>
              <CoachStatsPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/attendance"
        element={
          <ProtectedRoute roles={["coach"]}>
            <DashboardLayout>
              <AttendancePage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/video-analysis"
        element={
          <ProtectedRoute roles={["coach"]}>
            <DashboardLayout>
              <VideoAnalysisPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <NotificationsPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
