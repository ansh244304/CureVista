// src/pages/Doctor/DoctorDashboardPage.tsx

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
            className="
              h-6
              w-6
              animate-spin
              text-teal-600
            "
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

    <main className="min-h-screen bg-slate-50 px-6 py-10">

      <div className="mx-auto max-w-7xl">


        {/* ================================= */}
        {/* HEADER */}
        {/* ================================= */}

        <div>

          <p
            className="
              text-sm
              font-semibold
              uppercase
              tracking-wider
              text-teal-600
            "
          >
            Doctor Portal
          </p>


          <h1
            className="
              mt-2
              text-3xl
              font-bold
              text-[#0B2942]
            "
          >
            Doctor Dashboard
          </h1>


          <p className="mt-2 text-slate-500">

            Manage your patients and appointments.

          </p>

        </div>


        {/* ================================= */}
        {/* ERROR */}
        {/* ================================= */}

        {error && (

          <div
            className="
              mt-6
              rounded-2xl
              border
              border-red-100
              bg-red-50
              p-4
              text-sm
              text-red-600
            "
          >

            {error}

          </div>

        )}


        {/* ================================= */}
        {/* STATS */}
        {/* ================================= */}

        <div
          className="
            mt-8
            grid
            gap-5
            md:grid-cols-3
          "
        >


          {/* ================================= */}
          {/* TODAY */}
          {/* ================================= */}

          <div
            className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-6
              shadow-sm
            "
          >

            <div
              className="
                flex
                items-center
                justify-between
              "
            >

              <div>

                <p className="text-sm text-slate-500">

                  Today's Appointments

                </p>


                <p
                  className="
                    mt-2
                    text-3xl
                    font-bold
                    text-[#0B2942]
                  "
                >

                  {todayAppointments.length}

                </p>

              </div>


              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-teal-50
                  text-teal-600
                "
              >

                <CalendarDays
                  className="h-6 w-6"
                />

              </div>

            </div>

          </div>


          {/* ================================= */}
          {/* TOTAL PATIENTS */}
          {/* ================================= */}

          <div
            className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-6
              shadow-sm
            "
          >

            <div
              className="
                flex
                items-center
                justify-between
              "
            >

              <div>

                <p className="text-sm text-slate-500">

                  Total Patients

                </p>


                <p
                  className="
                    mt-2
                    text-3xl
                    font-bold
                    text-[#0B2942]
                  "
                >

                  {totalPatients}

                </p>

              </div>


              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-blue-50
                  text-blue-600
                "
              >

                <Users
                  className="h-6 w-6"
                />

              </div>

            </div>

          </div>


          {/* ================================= */}
          {/* PENDING */}
          {/* ================================= */}

          <div
            className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-6
              shadow-sm
            "
          >

            <div
              className="
                flex
                items-center
                justify-between
              "
            >

              <div>

                <p className="text-sm text-slate-500">

                  Pending Appointments

                </p>


                <p
                  className="
                    mt-2
                    text-3xl
                    font-bold
                    text-[#0B2942]
                  "
                >

                  {pendingAppointments.length}

                </p>

              </div>


              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-amber-50
                  text-amber-600
                "
              >

                <Clock
                  className="h-6 w-6"
                />

              </div>

            </div>

          </div>

        </div>


        {/* ================================= */}
        {/* APPOINTMENTS */}
        {/* ================================= */}

        <section
          className="
            mt-8
            overflow-hidden
            rounded-2xl
            border
            border-slate-200
            bg-white
            shadow-sm
          "
        >


          {/* ================================= */}
          {/* SECTION HEADER */}
          {/* ================================= */}

          <div
            className="
              border-b
              border-slate-200
              p-6
            "
          >

            <h2
              className="
                text-xl
                font-bold
                text-[#0B2942]
              "
            >

              Appointments

            </h2>


            <p
              className="
                mt-1
                text-sm
                text-slate-500
              "
            >

              Patient appointments assigned to you.

            </p>

          </div>


          {/* ================================= */}
          {/* EMPTY */}
          {/* ================================= */}

          {appointments.length === 0 ? (

            <div
              className="
                p-10
                text-center
              "
            >

              <CalendarDays
                className="
                  mx-auto
                  h-10
                  w-10
                  text-slate-300
                "
              />


              <p
                className="
                  mt-3
                  font-semibold
                  text-slate-700
                "
              >

                No appointments

              </p>


              <p
                className="
                  mt-1
                  text-sm
                  text-slate-500
                "
              >

                You don't have any appointments yet.

              </p>

            </div>

          ) : (

            <div
              className="
                divide-y
                divide-slate-100
              "
            >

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
                      className="
                        p-6
                        transition
                        hover:bg-slate-50
                      "
                    >


                      {/* ================================= */}
                      {/* TOP SECTION */}
                      {/* ================================= */}

                      <div
                        className="
                          flex
                          flex-col
                          gap-5
                          lg:flex-row
                          lg:items-center
                          lg:justify-between
                        "
                      >


                        {/* ================================= */}
                        {/* PATIENT */}
                        {/* ================================= */}

                        <div
                          className="
                            flex
                            items-start
                            gap-4
                          "
                        >

                          <div
                            className="
                              flex
                              h-12
                              w-12
                              shrink-0
                              items-center
                              justify-center
                              rounded-full
                              bg-teal-50
                              font-bold
                              text-teal-700
                            "
                          >

                            {patient?.name
                              ?.charAt(0)
                              ?.toUpperCase() ||
                              "P"}

                          </div>


                          <div>

                            <h3
                              className="
                                font-semibold
                                text-slate-900
                              "
                            >

                              {patient?.name ||
                                "Unknown Patient"}

                            </h3>


                            {patient?.email && (

                              <div
                                className="
                                  mt-1
                                  flex
                                  items-center
                                  gap-2
                                  text-sm
                                  text-slate-500
                                "
                              >

                                <Mail
                                  className="
                                    h-4
                                    w-4
                                  "
                                />

                                {patient.email}

                              </div>

                            )}


                            {patient?.phone && (

                              <div
                                className="
                                  mt-1
                                  flex
                                  items-center
                                  gap-2
                                  text-sm
                                  text-slate-500
                                "
                              >

                                <Phone
                                  className="
                                    h-4
                                    w-4
                                  "
                                />

                                {patient.phone}

                              </div>

                            )}

                          </div>

                        </div>


                        {/* ================================= */}
                        {/* DATE / TIME / STATUS */}
                        {/* ================================= */}

                        <div
                          className="
                            flex
                            flex-col
                            gap-2
                            lg:text-right
                          "
                        >

                          <p
                            className="
                              font-semibold
                              text-teal-600
                            "
                          >

                            {appointmentDate.toLocaleDateString(
                              "en-IN",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              }
                            )}

                          </p>


                          <p
                            className="
                              text-sm
                              text-slate-500
                            "
                          >

                            {appointmentDate.toLocaleTimeString(
                              "en-IN",
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )}

                          </p>


                          <div>

                            <span
                              className={`
                                inline-flex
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
                                      "COMPLETED"

                                    ? "bg-blue-50 text-blue-700"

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

                      </div>


                      {/* ================================= */}
                      {/* REASON */}
                      {/* ================================= */}

                      {appointment.reason && (

                        <div
                          className="
                            mt-5
                            rounded-xl
                            bg-slate-50
                            p-4
                          "
                        >

                          <p
                            className="
                              text-xs
                              font-semibold
                              uppercase
                              tracking-wide
                              text-slate-400
                            "
                          >

                            Reason

                          </p>


                          <p
                            className="
                              mt-1
                              text-sm
                              text-slate-700
                            "
                          >

                            {appointment.reason}

                          </p>

                        </div>

                      )}


                      {/* ================================= */}
                      {/* ACTION BUTTONS */}
                      {/* ================================= */}

                      <div
                        className="
                          mt-5
                          flex
                          flex-col
                          gap-3
                          sm:flex-row
                          sm:justify-end
                        "
                      >


                        {/* ================================= */}
                        {/* PENDING → CONFIRM */}
                        {/* ================================= */}

                        {appointment.status ===
                          "PENDING" && (

                          <button
                            type="button"
                            disabled={
                              confirmingId ===
                              appointment.id
                            }
                            onClick={() =>
                              handleConfirmAppointment(
                                appointment.id
                              )
                            }
                            className="
                              inline-flex
                              items-center
                              justify-center
                              gap-2
                              rounded-xl
                              bg-green-600
                              px-5
                              py-3
                              text-sm
                              font-semibold
                              text-white
                              shadow-sm
                              transition
                              hover:bg-green-700
                              disabled:cursor-not-allowed
                              disabled:opacity-60
                            "
                          >

                            {confirmingId ===
                            appointment.id ? (

                              <>
                                <Loader2
                                  className="
                                    h-5
                                    w-5
                                    animate-spin
                                  "
                                />

                                Confirming...

                              </>

                            ) : (

                              <>
                                <CheckCircle
                                  className="
                                    h-5
                                    w-5
                                  "
                                />

                                Confirm Appointment

                              </>

                            )}

                          </button>

                        )}


                        {/* ================================= */}
                        {/* CONFIRMED → JOIN VIDEO */}
                        {/* ================================= */}

                        {appointment.status ===
                          "CONFIRMED" && (

                          <button
                            type="button"
                            onClick={() =>
                              handleJoinVideoCall(
                                appointment.id
                              )
                            }
                            className="
                              inline-flex
                              items-center
                              justify-center
                              gap-2
                              rounded-xl
                              bg-teal-600
                              px-5
                              py-3
                              text-sm
                              font-semibold
                              text-white
                              shadow-sm
                              transition
                              hover:bg-teal-700
                              active:scale-[0.98]
                            "
                          >

                            <Video
                              className="
                                h-5
                                w-5
                              "
                            />

                            Join Video Call

                          </button>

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