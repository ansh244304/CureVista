import axios from "axios";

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
  Scissors,
  Building2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import {
  getMyAppointments,
} from "../../api/appointmentApi";

import {
  getMySurgeryBookings,
  type SurgeryBooking,
} from "../../api/surgeryBookingApi";

import { Button, LinkButton } from "../../components/ui/Button";
import { PageHeader } from "../../components/ui/SectionHeading";
import { StatCard } from "../../components/ui/StatCard";
import { StatusBadge } from "../../components/ui/Badge";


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
    surgeryBookings,
    setSurgeryBookings,
  ] = useState<SurgeryBooking[]>([]);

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

  const hour = new Date().getHours();
  const greeting =
    hour < 12
      ? "Good morning"
      : hour < 17
        ? "Good afternoon"
        : "Good evening";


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
        axios.isAxiosError(err) ? err.response?.data : undefined
      );

      setError(
        axios.isAxiosError(err)
          ? err.response?.data?.message || "Unable to load appointments."
          : "Unable to load appointments."
      );

    } finally {

      setLoading(false);
      setRefreshing(false);

    }

  };


  // ========================================
  // LOAD SURGERY BOOKINGS
  // ========================================

  const loadSurgeryBookings = async () => {
    try {
      const response = (await getMySurgeryBookings()) as {
        bookings?: SurgeryBooking[];
      };
      setSurgeryBookings(response.bookings || []);
    } catch (err: unknown) {
      console.error("Surgery bookings error:", err);
    }
  };


  // ========================================
  // INITIAL LOAD
  // ========================================

  useEffect(() => {

    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadAppointments();

    void loadSurgeryBookings();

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
  // CONFIRMED SURGERY BOOKINGS
  // ========================================

  const visibleSurgeryBookings =
    surgeryBookings.filter(
      (booking) =>
        booking.status === "CONFIRMED" ||
        booking.status === "CANCELLED" ||
        booking.status === "COMPLETED"
    );



  // ========================================
  // LOADING
  // ========================================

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



  // ========================================
  // PAGE
  // ========================================

  return (

    <main className="cv-fade-in min-h-screen bg-slate-50">


      {/* ================================= */}
      {/* HEADER */}
      {/* ================================= */}

      <PageHeader
        eyebrow="Patient portal"
        title={`${greeting}!`}
        subtitle="Manage your appointments and health information."
      >

        <Button
          type="button"
          variant="outline"
          onClick={() => {
            void loadAppointments(false);
            void loadSurgeryBookings();
          }}
          disabled={refreshing}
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

        </Button>

      </PageHeader>


      <div className="cv-container py-10">


        {/* ================================= */}
        {/* ERROR */}
        {/* ================================= */}

        {error && (

          <div className="mb-6 flex items-center justify-between rounded-2xl border border-red-200 bg-red-50 p-4">

            <p className="text-sm font-medium text-red-600">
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

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">


          {/* UPCOMING */}

          <StatCard
            icon={CalendarDays}
            label="Upcoming"
            value={upcomingAppointments.length}
            accent="brand"
          />



          {/* TOTAL */}

          <StatCard
            icon={Clock}
            label="Total Appointments"
            value={appointments.length}
            accent="sky"
          />



          {/* PENDING */}

          <StatCard
            icon={Clock}
            label="Pending"
            value={pendingAppointments.length}
            accent="amber"
          />



          {/* CONFIRMED */}

          <StatCard
            icon={HeartPulse}
            label="Confirmed"
            value={confirmedAppointments.length}
            accent="navy"
          />

        </div>



        {/* ================================= */}
        {/* QUICK ACTIONS */}
        {/* ================================= */}

        <section className="mt-10">

          <p className="cv-eyebrow">
            Shortcuts
          </p>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Quick Actions
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-3">


            {/* FIND DOCTOR */}

            <button
              type="button"
              onClick={() =>
                navigate("/doctors")
              }
              className="cv-card-hover group rounded-2xl p-6 text-left"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">

                  <Stethoscope className="h-5 w-5" />

                </div>

                <ArrowRight
                  className="h-5 w-5 text-slate-300 transition group-hover:translate-x-1 group-hover:text-brand-600"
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
              className="cv-card-hover group rounded-2xl p-6 text-left"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">

                  <HeartPulse className="h-5 w-5" />

                </div>

                <ArrowRight
                  className="h-5 w-5 text-slate-300 transition group-hover:translate-x-1 group-hover:text-brand-600"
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
              className="cv-card-hover group rounded-2xl p-6 text-left"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">

                  <UserRound className="h-5 w-5" />

                </div>

                <ArrowRight
                  className="h-5 w-5 text-slate-300 transition group-hover:translate-x-1 group-hover:text-brand-600"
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

        <section className="cv-card mt-10 overflow-hidden p-0">


          {/* HEADER */}

          <div className="flex flex-col gap-3 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="cv-eyebrow">
                Schedule
              </p>

              <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
                Upcoming Appointments
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your next scheduled appointments.
              </p>

            </div>

            <LinkButton
              to="/doctors"
              variant="outline"
              size="sm"
            >

              Book Appointment

              <ArrowRight className="h-4 w-4" />

            </LinkButton>

          </div>



          {/* EMPTY */}

          {upcomingAppointments.length === 0 ? (

            <div className="p-12 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">

                <CalendarDays className="h-7 w-7" />

              </div>

              <h3 className="mt-4 font-semibold text-slate-800">
                No upcoming appointments
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Book an appointment with a doctor.
              </p>

              <LinkButton
                to="/doctors"
                className="mt-5"
              >
                Find Doctor
              </LinkButton>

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
                              className="h-14 w-14 rounded-full object-cover ring-4 ring-brand-50"
                            />

                          ) : (

                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">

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

                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-700">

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

                        <StatusBadge
                          status={appointment.status}
                        />

                      </div>

                    </div>

                  );

                })}

            </div>

          )}

        </section>



        {/* ================================= */}
        {/* SURGERY BOOKINGS */}
        {/* ================================= */}

        <section className="cv-card mt-10 overflow-hidden p-0">

          <div className="flex flex-col gap-3 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="cv-eyebrow">
                Surgeries
              </p>

              <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
                Surgery Bookings
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Confirmed surgery bookings and their scheduled date and time.
              </p>

            </div>

            <LinkButton
              to="/surgeries"
              variant="outline"
              size="sm"
            >

              Book Surgery

              <ArrowRight className="h-4 w-4" />

            </LinkButton>

          </div>

          {visibleSurgeryBookings.length === 0 ? (

            <div className="p-12 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">

                <Scissors className="h-7 w-7" />

              </div>

              <h3 className="mt-4 font-semibold text-slate-800">
                No surgery bookings yet
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Compare hospital prices and book a surgery.
              </p>

              <LinkButton to="/surgeries" className="mt-5">
                Explore Surgeries
              </LinkButton>

            </div>

          ) : (

            <div className="divide-y divide-slate-100">

              {visibleSurgeryBookings.map((booking) => {

                const date = new Date(booking.date);

                return (

                  <div
                    key={booking.id}
                    className="p-6 transition hover:bg-slate-50"
                  >

                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                      <div className="flex items-center gap-4">

                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">

                          <Scissors className="h-6 w-6" />

                        </div>

                        <div>

                          <h3 className="font-semibold text-slate-900">
                            {booking.surgery?.name || "Surgery"}
                          </h3>

                          <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">

                            <Building2 className="h-3.5 w-3.5" />

                            {booking.hospital?.name || "Hospital"}

                            {booking.hospital?.city
                              ? `, ${booking.hospital.city}`
                              : ""}

                          </p>

                          {booking.notes && (
                            <p className="mt-1 max-w-md text-xs text-slate-400">
                              Notes: {booking.notes}
                            </p>
                          )}

                        </div>

                      </div>

                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-700">

                          <CalendarDays className="h-5 w-5" />

                        </div>

                        <div>

                          <p className="text-sm font-semibold text-slate-800">

                            {date.toLocaleDateString("en-IN", {
                              weekday: "short",
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}

                          </p>

                          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">

                            <Clock className="h-3.5 w-3.5" />

                            {date.toLocaleTimeString("en-IN", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}

                          </p>

                        </div>

                      </div>

                      <div>

                        <p className="text-xs text-slate-400">
                          Surgery Cost
                        </p>

                        <p className="mt-1 font-semibold text-slate-800">
                          ₹{booking.amount}
                        </p>

                      </div>

                      <StatusBadge status={booking.status} />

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

        <section className="mt-10 grid gap-6 md:grid-cols-2">


          {/* HEALTH */}

          <div className="cv-card p-6">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">

                <HeartPulse className="h-6 w-6" />

              </div>

              <div>

                <h2 className="font-bold text-slate-900">
                  Health Profile
                </h2>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Keep your age, blood group, allergies,
                  medical history and emergency contact
                  information updated.
                </p>

              </div>

            </div>

            <Button
              type="button"
              variant="outline"
              className="mt-5"
              onClick={() =>
                navigate("/profile")
              }
            >

              Update Health Profile

              <ArrowRight className="h-4 w-4" />

            </Button>

          </div>



          {/* FIND DOCTOR */}

          <div className="cv-card p-6">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-700">

                <Stethoscope className="h-6 w-6" />

              </div>

              <div>

                <h2 className="font-bold text-slate-900">
                  Need Medical Help?
                </h2>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Find a specialist, compare doctors
                  and book your next consultation.
                </p>

              </div>

            </div>

            <Button
              type="button"
              className="mt-5"
              onClick={() =>
                navigate("/doctors")
              }
            >

              Find a Doctor

              <ArrowRight className="h-4 w-4" />

            </Button>

          </div>

        </section>



        {/* ================================= */}
        {/* LOCATION / INFO */}
        {/* ================================= */}

        <div className="mt-6 flex items-center gap-2 rounded-xl bg-navy-50 px-5 py-4 text-sm text-navy-700">

          <MapPin className="h-4 w-4 text-brand-600" />

          CureVista Healthcare Portal

        </div>

      </div>

    </main>

  );

}
