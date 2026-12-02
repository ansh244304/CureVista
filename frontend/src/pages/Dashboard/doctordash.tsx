import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  CalendarDays,
  Users,
  Clock,
  Loader2,
  Mail,
  Phone,
  Video,
  CheckCircle,
} from "lucide-react";

import api from "../../api/axios";

import {
  getDoctorAppointments,
} from "../../api/appointmentApi";

import { Button } from "../../components/ui/Button";
import { PageHeader } from "../../components/ui/SectionHeading";
import { StatCard } from "../../components/ui/StatCard";
import { StatusBadge } from "../../components/ui/Badge";


// ==========================================
// TYPES
// ==========================================

interface Patient {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
}

interface Appointment {
  id: string;
  date: string;
  reason?: string | null;
  notes?: string | null;
  status: string;
  appointmentFee: number;

  user?: Patient;
}

interface AppointmentResponse {
  success: boolean;
  count: number;
  appointments: Appointment[];
}


// ==========================================
// COMPONENT
// ==========================================

export default function DoctorDashboardPage() {

  const navigate = useNavigate();


  // ==========================================
  // STATE
  // ==========================================

  const [appointments, setAppointments] =
    useState<Appointment[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [confirmingId, setConfirmingId] =
    useState<string | null>(null);


  // ==========================================
  // LOAD DOCTOR APPOINTMENTS
  // ==========================================

  const loadAppointments = async () => {

    try {

      setLoading(true);
      setError("");

      const response =
        (await getDoctorAppointments()) as AppointmentResponse;

      setAppointments(
        response.appointments || []
      );

    } catch (error: any) {

      console.error(
        "Doctor appointments error:",
        error
      );

      console.log(
        "Backend response:",
        error?.response?.data
      );

      setError(
        error?.response?.data?.message ||
        "Unable to load appointments."
      );

    } finally {

      setLoading(false);

    }

  };


  // ==========================================
  // INITIAL LOAD
  // ==========================================

  useEffect(() => {

    void loadAppointments();

  }, []);


  // ==========================================
  // CONFIRM APPOINTMENT
  // ==========================================

  const handleConfirmAppointment = async (
    appointmentId: string
  ) => {

    try {

      setConfirmingId(appointmentId);
      setError("");

      await api.put(
        `/appointments/${appointmentId}`,
        {
          status: "CONFIRMED",
        }
      );

      // Reload appointments
      await loadAppointments();

    } catch (error: any) {

      console.error(
        "Confirm appointment error:",
        error
      );

      console.log(
        "Backend response:",
        error?.response?.data
      );

      setError(
        error?.response?.data?.message ||
        "Unable to confirm appointment."
      );

    } finally {

      setConfirmingId(null);

    }

  };


  // ==========================================
  // JOIN VIDEO CALL
  // ==========================================

  const handleJoinVideoCall = (
    appointmentId: string
  ) => {

    navigate(
      `/appointments/${appointmentId}/video`
    );

  };


  // ==========================================
  // TODAY'S APPOINTMENTS
  // ==========================================

  const todayAppointments =
    useMemo(() => {

      const today =
        new Date();

      return appointments.filter(
        (appointment) => {

          const date =
            new Date(
              appointment.date
            );

          return (
            date.getDate() ===
              today.getDate() &&

            date.getMonth() ===
              today.getMonth() &&

            date.getFullYear() ===
              today.getFullYear()
          );

        }
      );

    }, [appointments]);


  // ==========================================
  // PENDING APPOINTMENTS
  // ==========================================

  const pendingAppointments =
    useMemo(() => {

      return appointments.filter(
        (appointment) =>
          appointment.status ===
          "PENDING"
      );

    }, [appointments]);


  // ==========================================
  // UNIQUE PATIENTS
  // ==========================================

  const totalPatients =
    useMemo(() => {

      const patientIds =
        new Set(
          appointments
            .map(
              (appointment) =>
                appointment.user?.id
            )
            .filter(Boolean)
        );

      return patientIds.size;

    }, [appointments]);


  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {

    return (

      <main className="flex min-h-screen items-center justify-center bg-slate-50">

        <div className="flex items-center gap-3 text-slate-600">

          <Loader2
            className="h-6 w-6 animate-spin text-brand-600"
          />

          <span>
            Loading dashboard...
          </span>

        </div>

      </main>

    );

  }


  // ==========================================
  // MAIN UI
  // ==========================================

  return (

    <main className="cv-fade-in min-h-screen bg-slate-50">


      {/* ================================= */}
      {/* HEADER */}
      {/* ================================= */}

      <PageHeader
        eyebrow="Doctor portal"
        title="Doctor Dashboard"
        subtitle="Manage your patients and appointments."
      />


      <div className="cv-container py-10">


        {/* ================================= */}
        {/* ERROR */}
        {/* ================================= */}

        {error && (

          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">

            {error}

          </div>

        )}


        {/* ================================= */}
        {/* STATS */}
        {/* ================================= */}

        <div className="grid gap-5 md:grid-cols-3">


          {/* ================================= */}
          {/* TODAY */}
          {/* ================================= */}

          <StatCard
            icon={CalendarDays}
            label="Today's Appointments"
            value={todayAppointments.length}
            accent="brand"
          />


          {/* ================================= */}
          {/* TOTAL PATIENTS */}
          {/* ================================= */}

          <StatCard
            icon={Users}
            label="Total Patients"
            value={totalPatients}
            accent="sky"
          />


          {/* ================================= */}
          {/* PENDING */}
          {/* ================================= */}

          <StatCard
            icon={Clock}
            label="Pending Appointments"
            value={pendingAppointments.length}
            accent="amber"
          />

        </div>


        {/* ================================= */}
        {/* APPOINTMENTS */}
        {/* ================================= */}

        <section className="cv-card mt-10 overflow-hidden p-0">


          {/* ================================= */}
          {/* SECTION HEADER */}
          {/* ================================= */}

          <div className="border-b border-slate-100 p-6">

            <p className="cv-eyebrow">
              Schedule
            </p>

            <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">

              Appointments

            </h2>


            <p className="mt-1 text-sm text-slate-500">

              Patient appointments assigned to you.

            </p>

          </div>


          {/* ================================= */}
          {/* EMPTY */}
          {/* ================================= */}

          {appointments.length === 0 ? (

            <div className="p-10 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">

                <CalendarDays className="h-7 w-7" />

              </div>


              <p className="mt-4 font-semibold text-slate-800">

                No appointments

              </p>


              <p className="mt-1 text-sm text-slate-500">

                You don't have any appointments yet.

              </p>

            </div>

          ) : (

            <div className="divide-y divide-slate-100">

              {appointments.map(
                (appointment) => {

                  const patient =
                    appointment.user;

                  const appointmentDate =
                    new Date(
                      appointment.date
                    );


                  return (

                    <div
                      key={appointment.id}
                      className="p-6 transition hover:bg-slate-50"
                    >


                      {/* ================================= */}
                      {/* TOP SECTION */}
                      {/* ================================= */}

                      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">


                        {/* ================================= */}
                        {/* PATIENT */}
                        {/* ================================= */}

                        <div className="flex items-start gap-4">

                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 font-bold text-brand-700">

                            {patient?.name
                              ?.charAt(0)
                              ?.toUpperCase() ||
                              "P"}

                          </div>


                          <div>

                            <h3 className="font-semibold text-slate-900">

                              {patient?.name ||
                                "Unknown Patient"}

                            </h3>


                            {patient?.email && (

                              <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">

                                <Mail className="h-4 w-4" />

                                {patient.email}

                              </div>

                            )}


                            {patient?.phone && (

                              <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">

                                <Phone className="h-4 w-4" />

                                {patient.phone}

                              </div>

                            )}

                          </div>

                        </div>


                        {/* ================================= */}
                        {/* DATE / TIME / STATUS */}
                        {/* ================================= */}

                        <div className="flex flex-col items-start gap-2 lg:items-end">

                          <p className="font-semibold text-brand-600">

                            {appointmentDate.toLocaleDateString(
                              "en-IN",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              }
                            )}

                          </p>


                          <p className="text-sm text-slate-500">

                            {appointmentDate.toLocaleTimeString(
                              "en-IN",
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )}

                          </p>


                          <StatusBadge
                            status={appointment.status}
                          />

                        </div>

                      </div>


                      {/* ================================= */}
                      {/* REASON */}
                      {/* ================================= */}

                      {appointment.reason && (

                        <div className="mt-5 rounded-xl bg-navy-50 p-4">

                          <p className="cv-eyebrow">

                            Reason

                          </p>


                          <p className="mt-1 text-sm text-navy-800">

                            {appointment.reason}

                          </p>

                        </div>

                      )}


                      {/* ================================= */}
                      {/* ACTION BUTTONS */}
                      {/* ================================= */}

                      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">


                        {/* ================================= */}
                        {/* PENDING → CONFIRM */}
                        {/* ================================= */}

                        {appointment.status ===
                          "PENDING" && (

                          <Button
                            type="button"
                            variant="outline"
                            disabled={
                              confirmingId ===
                              appointment.id
                            }
                            onClick={() =>
                              handleConfirmAppointment(
                                appointment.id
                              )
                            }
                          >

                            {confirmingId ===
                            appointment.id ? (

                              <>
                                <Loader2
                                  className="h-5 w-5 animate-spin"
                                />

                                Confirming...

                              </>

                            ) : (

                              <>
                                <CheckCircle
                                  className="h-5 w-5"
                                />

                                Confirm Appointment

                              </>

                            )}

                          </Button>

                        )}


                        {/* ================================= */}
                        {/* CONFIRMED → JOIN VIDEO */}
                        {/* ================================= */}

                        {appointment.status ===
                          "CONFIRMED" && (

                          <Button
                            type="button"
                            variant="primary"
                            onClick={() =>
                              handleJoinVideoCall(
                                appointment.id
                              )
                            }
                          >

                            <Video className="h-5 w-5" />

                            Join Video Call

                          </Button>

                        )}

                      </div>

                    </div>

                  );

                }
              )}

            </div>

          )}

        </section>

      </div>

    </main>

  );

}
