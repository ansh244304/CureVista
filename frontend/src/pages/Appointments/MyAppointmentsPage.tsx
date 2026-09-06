// src/pages/Appointments/MyAppointmentsPage.tsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  Clock,
  Video,
  UserRound,
  RefreshCw,
} from "lucide-react";

import api from "../../api/axios";

interface DoctorUser {
  name: string;
  email?: string;
}

interface Doctor {
  id: string;
  specialization: string;
  user: DoctorUser;
}

interface Appointment {
  id: string;
  date: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
  reason?: string;
  notes?: string;
  appointmentFee: number;
  doctor: Doctor;
}

export default function MyAppointmentsPage() {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/appointments/my");

      setAppointments(response.data.appointments || []);
    } catch (error: unknown) {
      console.error("GET APPOINTMENTS ERROR:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load your appointments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAppointments();
  }, []);

  const getStatusClass = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return "bg-green-100 text-green-700";

      case "PENDING":
        return "bg-yellow-100 text-yellow-700";

      case "CANCELLED":
        return "bg-red-100 text-red-700";

      case "COMPLETED":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-12">
        <div className="mx-auto max-w-6xl text-center">
          <RefreshCw className="mx-auto h-8 w-8 animate-spin text-teal-600" />

          <p className="mt-4 text-slate-500">
            Loading your appointments...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="font-medium text-red-700">
              {error}
            </p>

            <button
              onClick={fetchAppointments}
              className="mt-4 rounded-xl bg-teal-600 px-5 py-2.5 font-semibold text-white hover:bg-teal-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

        <div>
          <p className="font-semibold text-teal-600">
            CUREVISTA
          </p>

          <h1 className="mt-2 text-4xl font-bold text-slate-900">
            My Appointments
          </h1>

          <p className="mt-3 text-slate-500">
            View and manage your doctor appointments.
          </p>
        </div>

        {/* EMPTY STATE */}

        {appointments.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">

            <Calendar className="mx-auto h-12 w-12 text-slate-300" />

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              No appointments yet
            </h2>

            <p className="mt-2 text-slate-500">
              You haven't booked any doctor appointments.
            </p>

            <button
              onClick={() => navigate("/doctors")}
              className="mt-6 rounded-xl bg-teal-600 px-6 py-3 font-semibold text-white hover:bg-teal-700"
            >
              Find a Doctor
            </button>

          </div>
        ) : (

          /* APPOINTMENTS */

          <div className="mt-10 grid gap-6 md:grid-cols-2">

            {appointments.map((appointment) => (

              <div
                key={appointment.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >

                {/* DOCTOR */}

                <div className="flex items-start justify-between gap-4">

                  <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                      <UserRound className="h-6 w-6" />
                    </div>

                    <div>
                      <h2 className="font-bold text-slate-900">
                        Dr. {appointment.doctor.user.name}
                      </h2>

                      <p className="text-sm text-slate-500">
                        {appointment.doctor.specialization}
                      </p>
                    </div>

                  </div>

                  {/* STATUS */}

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                      appointment.status
                    )}`}
                  >
                    {appointment.status}
                  </span>

                </div>

                {/* DATE */}

                <div className="mt-6 grid grid-cols-2 gap-4">

                  <div className="rounded-xl bg-slate-50 p-4">

                    <div className="flex items-center gap-2 text-slate-500">
                      <Calendar className="h-4 w-4" />

                      <span className="text-sm">
                        Date
                      </span>
                    </div>

                    <p className="mt-2 font-semibold text-slate-900">
                      {formatDate(appointment.date)}
                    </p>

                  </div>

                  {/* TIME */}

                  <div className="rounded-xl bg-slate-50 p-4">

                    <div className="flex items-center gap-2 text-slate-500">
                      <Clock className="h-4 w-4" />

                      <span className="text-sm">
                        Time
                      </span>
                    </div>

                    <p className="mt-2 font-semibold text-slate-900">
                      {formatTime(appointment.date)}
                    </p>

                  </div>

                </div>

                {/* REASON */}

                {appointment.reason && (
                  <div className="mt-5">

                    <p className="text-sm font-medium text-slate-500">
                      Reason
                    </p>

                    <p className="mt-1 text-slate-700">
                      {appointment.reason}
                    </p>

                  </div>
                )}

                {/* FEE */}

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">

                  <span className="text-sm text-slate-500">
                    Consultation Fee
                  </span>

                  <span className="font-bold text-slate-900">
                    ₹{appointment.appointmentFee}
                  </span>

                </div>

                {/* VIDEO BUTTON */}

                {appointment.status === "CONFIRMED" && (
                  <button
                    onClick={() =>
                      navigate(
                        `/appointments/${appointment.id}/video`
                      )
                    }
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 font-semibold text-white transition hover:bg-teal-700"
                  >
                    <Video className="h-5 w-5" />

                    Join Video Consultation
                  </button>
                )}

                {/* COMPLETED */}

                {appointment.status === "COMPLETED" && (
                  <div className="mt-5 rounded-xl bg-blue-50 p-3 text-center text-sm font-medium text-blue-700">
                    Consultation completed
                  </div>
                )}

                {/* PENDING */}

                {appointment.status === "PENDING" && (
                  <div className="mt-5 rounded-xl bg-yellow-50 p-3 text-center text-sm font-medium text-yellow-700">
                    Waiting for doctor confirmation
                  </div>
                )}

                {/* CANCELLED */}

                {appointment.status === "CANCELLED" && (
                  <div className="mt-5 rounded-xl bg-red-50 p-3 text-center text-sm font-medium text-red-700">
                    This appointment was cancelled
                  </div>
                )}

              </div>

            ))}

          </div>
        )}

      </div>
    </div>
  );
}