// src/pages/Patient/PatientDashboardPage.tsx

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  CalendarDays,
  Clock,
  UserRound,
  HeartPulse,
  ArrowRight,
  Loader2,
  Stethoscope,
  MapPin,
  RefreshCw,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import {
  getMyAppointments,
} from "../../api/appointmentApi";


// ==========================================
// TYPES
// ==========================================

interface DoctorUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

interface Doctor {
  id: string;
  specialization?: string;
  experienceYrs?: number;
  consultationFee?: number;
  user?: DoctorUser;
}

interface Appointment {
  id: string;
  date: string;
  reason?: string | null;
  notes?: string | null;
  status: string;
  appointmentFee: number;
  doctor?: Doctor;
}

interface AppointmentResponse {
  success: boolean;
  count: number;
  appointments: Appointment[];
}


// ==========================================
// COMPONENT
// ==========================================

export default function PatientDashboardPage() {

  const navigate = useNavigate();


  // ========================================
  // STATE
  // ========================================

  const [
    appointments,
    setAppointments,
  ] = useState<Appointment[]>([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    refreshing,
    setRefreshing,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState("");



  // ========================================
  // LOAD APPOINTMENTS
  // ========================================

  const loadAppointments = async (
    showLoader = true
  ) => {

    try {

      if (showLoader) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }

      setError("");

      const response =
        (await getMyAppointments()) as AppointmentResponse;

      setAppointments(
        response.appointments || []
      );

    } catch (err: unknown) {

      console.error(
        "Patient dashboard error:",
        err
      );

      console.error(
        "Backend response:",
        err?.response?.data
      );

      setError(
        err?.response?.data?.message ||
        "Unable to load appointments."
      );

    } finally {

      setLoading(false);
      setRefreshing(false);

    }

  };


  // ========================================
  // INITIAL LOAD
  // ========================================

  useEffect(() => {

    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadAppointments();

  }, []);



  // ========================================
  // UPCOMING APPOINTMENTS
  // ========================================

  const upcomingAppointments =
    useMemo(() => {

      const now = new Date();

      return appointments
        .filter((appointment) => {

          const appointmentDate =
            new Date(
              appointment.date
            );

          return (
            appointmentDate >= now &&
            appointment.status !==
              "CANCELLED"
          );

        })
        .sort((a, b) => {

          return (
            new Date(a.date).getTime() -
            new Date(b.date).getTime()
          );

        });

    }, [appointments]);



  // ========================================
  // PENDING
  // ========================================

  const pendingAppointments =
    appointments.filter(
      (appointment) =>
        appointment.status ===
        "PENDING"
    );



  // ========================================
  // CONFIRMED
  // ========================================

  const confirmedAppointments =
    appointments.filter(
      (appointment) =>
        appointment.status ===
        "CONFIRMED"
    );



  // ========================================
  // LOADING
  // ========================================

  if (loading) {

    return (

      <main className="flex min-h-screen items-center justify-center bg-slate-50">

        <div className="flex items-center gap-3 text-slate-600">

          <Loader2
            className="h-6 w-6 animate-spin text-teal-600"
          />

          <span>
            Loading dashboard...
          </span>

        </div>

      </main>

    );

  }



  // ========================================
  // PAGE
  // ========================================

  return (

    <main className="min-h-screen bg-slate-50">

      <div className="mx-auto max-w-7xl px-6 py-10">


        {/* ================================= */}
        {/* HEADER */}
        {/* ================================= */}

        <section className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">

          <div>

            <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              Patient Portal
            </p>

            <h1 className="mt-2 text-3xl font-bold text-[#0B2942]">
              Patient Dashboard
            </h1>

            <p className="mt-2 text-slate-500">
              Manage your appointments and health information.
            </p>

          </div>


          {/* REFRESH */}

          <button
            type="button"
            onClick={() =>
              void loadAppointments(false)
            }
            disabled={refreshing}
            className="flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >

            <RefreshCw
              className={`h-4 w-4 ${
                refreshing
                  ? "animate-spin"
                  : ""
              }`}
            />

            {refreshing
              ? "Refreshing..."
              : "Refresh"}

          </button>

        </section>



        {/* ================================= */}
        {/* ERROR */}
        {/* ================================= */}

        {error && (

          <div className="mt-6 flex items-center justify-between rounded-2xl border border-red-100 bg-red-50 p-4">

            <p className="text-sm text-red-600">
              {error}
            </p>

            <button
              type="button"
              onClick={() =>
                void loadAppointments()
              }
              className="text-sm font-semibold text-red-700 underline"
            >
              Retry
            </button>

          </div>

        )}



        {/* ================================= */}
        {/* STATS */}
        {/* ================================= */}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">


          {/* UPCOMING */}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-slate-500">
                  Upcoming
                </p>

                <p className="mt-2 text-3xl font-bold text-[#0B2942]">
                  {upcomingAppointments.length}
                </p>

              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">

                <CalendarDays className="h-6 w-6" />

              </div>

            </div>

          </div>



          {/* TOTAL */}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-slate-500">
                  Total Appointments
                </p>

                <p className="mt-2 text-3xl font-bold text-[#0B2942]">
                  {appointments.length}
                </p>

              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">

                <Clock className="h-6 w-6" />

              </div>

            </div>

          </div>



          {/* PENDING */}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-slate-500">
                  Pending
                </p>

                <p className="mt-2 text-3xl font-bold text-[#0B2942]">
                  {pendingAppointments.length}
                </p>

              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">

                <Clock className="h-6 w-6" />

              </div>

            </div>

          </div>



          {/* CONFIRMED */}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-slate-500">
                  Confirmed
                </p>

                <p className="mt-2 text-3xl font-bold text-[#0B2942]">
                  {confirmedAppointments.length}
                </p>

              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">

                <HeartPulse className="h-6 w-6" />

              </div>

            </div>

          </div>

        </div>



        {/* ================================= */}
        {/* QUICK ACTIONS */}
        {/* ================================= */}

        <section className="mt-8">

          <h2 className="text-xl font-bold text-[#0B2942]">
            Quick Actions
          </h2>

          <div className="mt-4 grid gap-4 md:grid-cols-3">


            {/* FIND DOCTOR */}

            <button
              type="button"
              onClick={() =>
                navigate("/doctors")
              }
              className="group rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">

                  <Stethoscope className="h-5 w-5" />

                </div>

                <ArrowRight
                  className="h-5 w-5 text-slate-300 transition group-hover:translate-x-1 group-hover:text-teal-600"
                />

              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                Find a Doctor
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Find doctors and book an appointment.
              </p>

            </button>



            {/* HEALTH PROFILE */}

            <button
              type="button"
              onClick={() =>
                navigate("/profile")
              }
              className="group rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">

                  <HeartPulse className="h-5 w-5" />

                </div>

                <ArrowRight
                  className="h-5 w-5 text-slate-300 transition group-hover:translate-x-1 group-hover:text-teal-600"
                />

              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                Health Profile
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Manage your health information.
              </p>

            </button>



            {/* PROFILE */}

            <button
              type="button"
              onClick={() =>
                navigate("/profile")
              }
              className="group rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">

                  <UserRound className="h-5 w-5" />

                </div>

                <ArrowRight
                  className="h-5 w-5 text-slate-300 transition group-hover:translate-x-1 group-hover:text-teal-600"
                />

              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                My Profile
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Manage your personal information.
              </p>

            </button>

          </div>

        </section>



        {/* ================================= */}
        {/* UPCOMING APPOINTMENTS */}
        {/* ================================= */}

        <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">


          {/* HEADER */}

          <div className="flex flex-col gap-3 border-b border-slate-200 p-6 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <h2 className="text-xl font-bold text-[#0B2942]">
                Upcoming Appointments
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your next scheduled appointments.
              </p>

            </div>

            <button
              type="button"
              onClick={() =>
                navigate("/doctors")
              }
              className="flex items-center gap-2 text-sm font-semibold text-teal-600 hover:text-teal-700"
            >

              Book Appointment

              <ArrowRight className="h-4 w-4" />

            </button>

          </div>



          {/* EMPTY */}

          {upcomingAppointments.length === 0 ? (

            <div className="p-12 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600">

                <CalendarDays className="h-7 w-7" />

              </div>

              <h3 className="mt-4 font-semibold text-slate-800">
                No upcoming appointments
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Book an appointment with a doctor.
              </p>

              <button
                type="button"
                onClick={() =>
                  navigate("/doctors")
                }
                className="mt-5 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                Find Doctor
              </button>

            </div>

          ) : (

            /* ================================= */
            /* APPOINTMENT LIST */
            /* ================================= */

            <div className="divide-y divide-slate-100">

              {upcomingAppointments
                .slice(0, 5)
                .map((appointment) => {

                  const doctor =
                    appointment.doctor?.user;

                  const date =
                    new Date(
                      appointment.date
                    );


                  return (

                    <div
                      key={appointment.id}
                      className="p-6 transition hover:bg-slate-50"
                    >

                      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">


                        {/* DOCTOR */}

                        <div className="flex items-center gap-4">

                          {doctor?.image ? (

                            <img
                              src={doctor.image}
                              alt={
                                doctor.name ||
                                "Doctor"
                              }
                              className="h-14 w-14 rounded-full object-cover ring-4 ring-teal-50"
                            />

                          ) : (

                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600">

                              <UserRound className="h-6 w-6" />

                            </div>

                          )}


                          <div>

                            <h3 className="font-semibold text-slate-900">

                              {doctor?.name ||
                                "Doctor"}

                            </h3>

                            <p className="mt-1 text-sm text-slate-500">

                              {appointment.doctor?.specialization ||
                                "Medical consultation"}

                            </p>

                            {appointment.reason && (

                              <p className="mt-1 max-w-md text-xs text-slate-400">

                                Reason:{" "}
                                {appointment.reason}

                              </p>

                            )}

                          </div>

                        </div>



                        {/* DATE */}

                        <div className="flex items-center gap-3">

                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500">

                            <CalendarDays className="h-5 w-5" />

                          </div>

                          <div>

                            <p className="text-sm font-semibold text-slate-800">

                              {date.toLocaleDateString(
                                "en-IN",
                                {
                                  weekday: "short",
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                }
                              )}

                            </p>

                            <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">

                              <Clock className="h-3.5 w-3.5" />

                              {date.toLocaleTimeString(
                                "en-IN",
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )}

                            </p>

                          </div>

                        </div>



                        {/* FEE */}

                        <div>

                          <p className="text-xs text-slate-400">
                            Consultation Fee
                          </p>

                          <p className="mt-1 font-semibold text-slate-800">

                            ₹
                            {appointment.appointmentFee}

                          </p>

                        </div>



                        {/* STATUS */}

                        <span
                          className={`
                            inline-flex
                            w-fit
                            rounded-full
                            px-3
                            py-1
                            text-xs
                            font-semibold

                            ${
                              appointment.status ===
                              "PENDING"
                                ? "bg-amber-50 text-amber-700"
                                : appointment.status ===
                                  "CONFIRMED"
                                ? "bg-green-50 text-green-700"
                                : appointment.status ===
                                  "CANCELLED"
                                ? "bg-red-50 text-red-700"
                                : "bg-slate-100 text-slate-600"
                            }
                          `}
                        >

                          {appointment.status}

                        </span>

                      </div>

                    </div>

                  );

                })}

            </div>

          )}

        </section>



        {/* ================================= */}
        {/* HEALTH PROFILE CARD */}
        {/* ================================= */}

        <section className="mt-8 grid gap-6 md:grid-cols-2">


          {/* HEALTH */}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">

                <HeartPulse className="h-6 w-6" />

              </div>

              <div>

                <h2 className="font-bold text-[#0B2942]">
                  Health Profile
                </h2>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Keep your age, blood group, allergies,
                  medical history and emergency contact
                  information updated.
                </p>

              </div>

            </div>

            <button
              type="button"
              onClick={() =>
                navigate("/profile")
              }
              className="mt-5 flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >

              Update Health Profile

              <ArrowRight className="h-4 w-4" />

            </button>

          </div>



          {/* FIND DOCTOR */}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">

                <Stethoscope className="h-6 w-6" />

              </div>

              <div>

                <h2 className="font-bold text-[#0B2942]">
                  Need Medical Help?
                </h2>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Find a specialist, compare doctors
                  and book your next consultation.
                </p>

              </div>

            </div>

            <button
              type="button"
              onClick={() =>
                navigate("/doctors")
              }
              className="mt-5 flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
            >

              Find a Doctor

              <ArrowRight className="h-4 w-4" />

            </button>

          </div>

        </section>



        {/* ================================= */}
        {/* LOCATION / INFO */}
        {/* ================================= */}

        <div className="mt-6 flex items-center gap-2 rounded-xl bg-white px-5 py-4 text-sm text-slate-500 shadow-sm">

          <MapPin className="h-4 w-4 text-teal-600" />

          CureVista Healthcare Portal

        </div>

      </div>

    </main>

  );

}