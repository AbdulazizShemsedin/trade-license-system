import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './components/guards/ProtectedRoute';
import RoleGuard from './components/guards/RoleGuard';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ApplicantDashboard from './pages/applicant/ApplicantDashboard';
import NewApplication from './pages/applicant/NewApplication';
import ReviewQueue from './pages/officer/ReviewQueue';
import ApprovalQueue from './pages/officer/ApprovalQueue';
import AllApplications from './pages/officer/AllApplications';
import LicenseDetail from './pages/LicenseDetail';

function RootRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  const routes: Record<string, string> = {
    APPLICANT: '/applicant/dashboard',
    REVIEWER: '/officer/review-queue',
    APPROVER: '/officer/approval-queue',
  };
  return <Navigate to={routes[user.role] || '/login'} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          {/* Applicant */}
          <Route path="/applicant/dashboard" element={
            <RoleGuard allowedRoles={['APPLICANT']}><ApplicantDashboard /></RoleGuard>
          } />
          <Route path="/applicant/new-application" element={
            <RoleGuard allowedRoles={['APPLICANT']}><NewApplication /></RoleGuard>
          } />

          {/* Reviewer */}
          <Route path="/officer/review-queue" element={
            <RoleGuard allowedRoles={['REVIEWER']}><ReviewQueue /></RoleGuard>
          } />

          {/* Approver */}
          <Route path="/officer/approval-queue" element={
            <RoleGuard allowedRoles={['APPROVER']}><ApprovalQueue /></RoleGuard>
          } />

          {/* Officer shared */}
          <Route path="/officer/all" element={
            <RoleGuard allowedRoles={['REVIEWER', 'APPROVER']}><AllApplications /></RoleGuard>
          } />

          {/* Detail — all roles */}
          <Route path="/licenses/:id" element={<LicenseDetail />} />
        </Route>

        {/* Root redirect */}
        <Route path="/" element={<RootRedirect />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
