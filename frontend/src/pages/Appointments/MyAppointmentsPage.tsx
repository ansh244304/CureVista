// src/pages/Appointments/MyAppointmentsPage.tsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Clock, Video, UserRound, RefreshCw } from "lucide-react";
import axios from "axios";

import api from "../../api/axios";

import { PageHeader } from "../../components/ui/SectionHeading";
import { StatusBadge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { formatCurrency } from "../../utils/formatCurrency";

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
        axios.isAxiosError(error)
          ? error.response?.data?.message || "Unable to load your appointments."
          : "Unable to load your appointments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAppointments();
  }, []);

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
      <div className="cv-fade-in flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <RefreshCw className="mx-auto h-8 w-8 animate-spin text-brand-600" />

          <p className="mt-4 text-slate-500">Loading your appointments...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="cv-fade-in flex min-h-[60vh] items-center justify-center px-6">
        <div className="cv-card max-w-md text-center">
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
            <p className="font-medium text-red-700">{error}</p>

            <Button onClick={fetchAppointments} className="mt-4">
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cv-fade-in">
      <PageHeader
        eyebrow="CureVista"
        title="My Appointments"
        subtitle="View and manage your doctor appointments."
      />

      <div className="cv-container py-10 sm:py-14">
        {appointments.length === 0 ? (
          <div className="cv-card p-12 text-center">
            <Calendar className="mx-auto h-12 w-12 text-slate-300" />

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              No appointments yet
            </h2>

            <p className="mt-2 text-slate-500">
              You haven't booked any doctor appointments.
            </p>

            <Button onClick={() => navigate("/doctors")} className="mt-6">
              Find a Doctor
            </Button>
          </div>
        ) : (
          /* APPOINTMENTS */

          <div className="grid gap-6 md:grid-cols-2">
            {appointments.map((appointment) => (
              <div key={appointment.id} className="cv-card">
                {/* DOCTOR */}

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100">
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

                  <StatusBadge status={appointment.status} />
                </div>

                {/* DATE */}

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-navy-50 p-4">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Calendar className="h-4 w-4" />

                      <span className="text-sm">Date</span>
                    </div>

                    <p className="mt-2 font-semibold text-slate-900">
                      {formatDate(appointment.date)}
                    </p>
                  </div>

                  {/* TIME */}

                  <div className="rounded-xl bg-navy-50 p-4">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Clock className="h-4 w-4" />

                      <span className="text-sm">Time</span>
                    </div>

                    <p className="mt-2 font-semibold text-slate-900">
                      {formatTime(appointment.date)}
                    </p>
                  </div>
                </div>

                {/* REASON */}

                {appointment.reason && (
                  <div className="mt-5">
                    <p className="text-sm font-medium text-slate-500">Reason</p>

                    <p className="mt-1 text-slate-700">{appointment.reason}</p>
                  </div>
                )}

                {/* FEE */}

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="text-sm text-slate-500">
                    Consultation Fee
                  </span>

                  <span className="font-bold text-slate-900">
                    {formatCurrency(appointment.appointmentFee)}
                  </span>
                </div>

                {/* VIDEO BUTTON */}

                {appointment.status === "CONFIRMED" && (
                  <Button
                    onClick={() =>
                      navigate(`/appointments/${appointment.id}/video`)
                    }
                    className="mt-5 w-full"
                  >
                    <Video className="h-5 w-5" />
                    Join Video Consultation
                  </Button>
                )}

                {/* COMPLETED */}

                {appointment.status === "COMPLETED" && (
                  <div className="mt-5 rounded-xl bg-slate-50 p-3 text-center text-sm font-medium text-slate-600">
                    Consultation completed
                  </div>
                )}

                {/* PENDING */}

                {appointment.status === "PENDING" && (
                  <div className="mt-5 rounded-xl bg-amber-50 p-3 text-center text-sm font-medium text-amber-700">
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
