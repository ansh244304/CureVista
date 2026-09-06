// src/routes/AppRoutes.tsx

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";
import ReportPage from "../pages/Report/ReportPage";
import HomePage from "../pages/HomePage";
import PatientDashboardPage from "../pages/Dashboard/PatientDash";
import LoginPage from "../pages/Auth/LoginPage";
import SignupPage from "../pages/Auth/SignupPage";
import  ProfilePage from "../pages/Profile/ProfilePage";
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

export default function AppRoutes() {
  return (
    <BrowserRouter>

      <Routes>

        {/* ================================= */}
        {/* AUTH */}
        {/* ================================= */}

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/signup"
          element={<SignupPage />}
        />


        {/* ================================= */}
        {/* MAIN APPLICATION */}
        {/* ================================= */}

        <Route element={<AppLayout />}>

          {/* HOME */}

          <Route
            path="/"
            element={<HomePage />}
          />


          {/* HOSPITALS */}

          <Route
            path="/hospitals"
            element={<HospitalListPage />}
          />

          <Route
            path="/hospitals/:id"
            element={<HospitalDetailsPage />}
          />


          {/* DOCTORS */}

          <Route
            path="/doctors"
            element={<DoctorListPage />}
          />

          <Route
            path="/doctors/:id"
            element={<DoctorDetailsPage />}
          />


          {/* SURGERIES */}

          <Route
            path="/surgeries"
            element={<SurgeryListPage />}
          />

        <Route
  path="/surgeries/:id/compare"
  element={<SurgeryComparisonPage />}
/>


          {/* APPOINTMENT */}

          {/* APPOINTMENTS */}

<Route
  path="/appointments"
  element={<MyAppointmentsPage />}
/>

<Route
  path="/appointments/:doctorId"
  element={<BookAppointmentPage />}
/>

<Route
  path="/appointments/:appointmentId/video"
  element={<VideoSessionPage />}
/>

        </Route>
<Route path="/profile" element={<ProfilePage />} />


<Route
  path="/doctor/dashboard"
  element={<DoctorDashboardPage />}
/>
<Route path="/patient/dashboard" element={<PatientDashboardPage />} />
        {/* ================================= */}
        {/* 404 */}
        {/* ================================= */}

        <Route
          path="*"
          element={<NotFoundPage />}
        />
<Route
  path="/upload-reports"
  element={<UploadReportsPage />}
/>
 <Route path="/reports" element={<ReportPage />}  />
      </Routes>
     

    </BrowserRouter>
  );
}