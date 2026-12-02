// src/routes/AppRoutes.tsx

import { Navigate, Routes, Route } from "react-router-dom";
import type { ReactNode } from "react";

import AppLayout from "../components/layout/AppLayout";
import ReportPage from "../pages/Report/ReportPage";
import HomePage from "../pages/HomePage";
import PatientDashboardPage from "../pages/Dashboard/PatientDash";
import LoginPage from "../pages/Auth/LoginPage";
import SignupPage from "../pages/Auth/SignupPage";
import ForgotPasswordPage from "../pages/Auth/ForgotPasswordPage";
import ResetPasswordPage from "../pages/Auth/ResetPasswordPage";
import VideoConsultPage from "../pages/Appointments/VideoConsultPage";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";
import ProfilePage from "../pages/Profile/ProfilePage";
import DoctorDashboardPage from "../pages/Dashboard/doctordash";
import HospitalListPage from "../pages/Hospitals/HospitalListPage";
import HospitalDetailsPage from "../pages/Hospitals/HospitalDetailsPage";
import UploadReportsPage from "../pages/Report/UploadReportPage";
import DoctorListPage from "../pages/Doctors/DoctorListPage";
import DoctorDetailsPage from "../pages/Doctors/DoctorDetailsPage";
import MyAppointmentsPage from "../pages/Appointments/MyAppointmentsPage";
import VideoSessionPage from "../pages/Appointments/VideoSessionPage";
import SurgeryListPage from "../pages/Surgeries/SurgeryListPage";
import SurgeryComparisonPage from "../pages/Surgeries/SurgeryComparisonPage";
import BookAppointmentPage from "../pages/Appointments/BookAppointmentPage";
import NotFoundPage from "../pages/NotFoundPage";
import { useAuth } from "../context/AuthContext";
import { Activity } from "lucide-react";

function ProtectedRoute({ children }: { children: ReactNode; role?: "doctor" | "patient" }) {
  const { loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50">
        <span className="flex h-12 w-12 animate-pulse items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700">
          <Activity className="h-6 w-6 text-white" />
        </span>
        <p className="text-sm font-medium text-slate-500">Loading your account…</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* ================================= */}
      {/* AUTH (standalone, no chrome) */}
      {/* ================================= */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* ================================= */}
      {/* FULL-SCREEN VIDEO CALL (no chrome) */}
      {/* ================================= */}
      <Route
        path="/appointments/:appointmentId/video"
        element={
          <ProtectedRoute>
            <VideoSessionPage />
          </ProtectedRoute>
        }
      />

      {/* ================================= */}
      {/* MAIN APPLICATION (Navbar + Footer) */}
      {/* ================================= */}
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />

        {/* Hospitals */}
        <Route path="/hospitals" element={<HospitalListPage />} />
        <Route path="/hospitals/:id" element={<HospitalDetailsPage />} />

        {/* Doctors */}
        <Route path="/doctors" element={<DoctorListPage />} />
        <Route path="/doctors/:id" element={<DoctorDetailsPage />} />

        {/* Surgeries */}
        <Route path="/surgeries" element={<SurgeryListPage />} />
        <Route path="/surgeries/:id/compare" element={<SurgeryComparisonPage />} />

        {/* Appointments */}
        <Route
          path="/appointments"
          element={
            <ProtectedRoute>
              <MyAppointmentsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/appointments/:doctorId"
          element={
            <ProtectedRoute>
              <BookAppointmentPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/video-consult"
          element={
            <ProtectedRoute>
              <VideoConsultPage />
            </ProtectedRoute>
          }
        />

        {/* Account */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/dashboard"
          element={
            <ProtectedRoute>
              <PatientDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor/dashboard"
          element={
            <ProtectedRoute>
              <DoctorDashboardPage />
            </ProtectedRoute>
          }
        />

        {/* Reports */}
        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <ReportPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/upload-reports"
          element={
            <ProtectedRoute>
              <UploadReportsPage />
            </ProtectedRoute>
          }
        />

        {/* Info */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
