import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/ui/Toast';
import { AppLayout } from './components/layout/AppLayout';
import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import Onboarding from './pages/auth/Onboarding';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Preview from './pages/Preview';
import Notifications from './pages/Notifications';
import Invitations from './pages/Invitations';
import { TeamList, TeamDetail, TeamMembers, TeamSettings, TeamRoles } from './pages/teams';
import { EnterpriseOverview, EnterpriseTeams, Billing, SSOConfig, AuditLog } from './pages/enterprise';
import { AdminDashboard, AdminUsers, AdminOrganizations, AdminLogs, AdminPlans, AdminConfig } from './pages/admin';
import { Profile, Security, Notifications as NotificationsSettings, Appearance, ApiKeys, Analytics } from './pages/settings';
import Editor from './pages/editor/Editor';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Landing />} />
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />

      {/* Protected routes with layout */}
      <Route path="/dashboard" element={<ProtectedRoute><AppLayout><Dashboard /></AppLayout></ProtectedRoute>} />
      <Route path="/projects" element={<ProtectedRoute><AppLayout><Projects /></AppLayout></ProtectedRoute>} />
      <Route path="/projects/:id/editor" element={<ProtectedRoute><AppLayout><Editor /></AppLayout></ProtectedRoute>} />
      <Route path="/projects/:id/preview" element={<ProtectedRoute><AppLayout><Preview /></AppLayout></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><AppLayout><Notifications /></AppLayout></ProtectedRoute>} />
      <Route path="/invitations" element={<ProtectedRoute><AppLayout><Invitations /></AppLayout></ProtectedRoute>} />
      <Route path="/analytics" element={<ProtectedRoute><AppLayout><Analytics /></AppLayout></ProtectedRoute>} />

      {/* Team routes */}
      <Route path="/teams" element={<ProtectedRoute><AppLayout><TeamList /></AppLayout></ProtectedRoute>} />
      <Route path="/teams/:id" element={<ProtectedRoute><AppLayout><TeamDetail /></AppLayout></ProtectedRoute>} />
      <Route path="/teams/:id/members" element={<ProtectedRoute><AppLayout><TeamMembers /></AppLayout></ProtectedRoute>} />
      <Route path="/teams/:id/settings" element={<ProtectedRoute><AppLayout><TeamSettings /></AppLayout></ProtectedRoute>} />
      <Route path="/teams/:id/roles" element={<ProtectedRoute><AppLayout><TeamRoles /></AppLayout></ProtectedRoute>} />

      {/* Enterprise routes */}
      <Route path="/enterprise" element={<ProtectedRoute><AppLayout><EnterpriseOverview /></AppLayout></ProtectedRoute>} />
      <Route path="/enterprise/teams" element={<ProtectedRoute><AppLayout><EnterpriseTeams /></AppLayout></ProtectedRoute>} />
      <Route path="/enterprise/billing" element={<ProtectedRoute><AppLayout><Billing /></AppLayout></ProtectedRoute>} />
      <Route path="/enterprise/sso" element={<ProtectedRoute><AppLayout><SSOConfig /></AppLayout></ProtectedRoute>} />
      <Route path="/enterprise/audit" element={<ProtectedRoute><AppLayout><AuditLog /></AppLayout></ProtectedRoute>} />
      <Route path="/billing" element={<ProtectedRoute><AppLayout><Billing /></AppLayout></ProtectedRoute>} />

      {/* Admin routes */}
      <Route path="/admin" element={<ProtectedRoute><AppLayout><AdminDashboard /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute><AppLayout><AdminUsers /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/organizations" element={<ProtectedRoute><AppLayout><AdminOrganizations /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/logs" element={<ProtectedRoute><AppLayout><AdminLogs /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/plans" element={<ProtectedRoute><AppLayout><AdminPlans /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/config" element={<ProtectedRoute><AppLayout><AdminConfig /></AppLayout></ProtectedRoute>} />

      {/* Settings routes */}
      <Route path="/settings" element={<ProtectedRoute><AppLayout><Profile /></AppLayout></ProtectedRoute>} />
      <Route path="/settings/security" element={<ProtectedRoute><AppLayout><Security /></AppLayout></ProtectedRoute>} />
      <Route path="/settings/notifications" element={<ProtectedRoute><AppLayout><NotificationsSettings /></AppLayout></ProtectedRoute>} />
      <Route path="/settings/appearance" element={<ProtectedRoute><AppLayout><Appearance /></AppLayout></ProtectedRoute>} />
      <Route path="/settings/api" element={<ProtectedRoute><AppLayout><ApiKeys /></AppLayout></ProtectedRoute>} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
