import {
  useCallback,
  useEffect,
  useState,
} from "react";

import axios from "axios";

import { Link } from "react-router-dom";

import {
  Activity,
  Building2,
  CalendarDays,
  CheckCircle,
  Clock,
  Globe,
  IndianRupee,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Scissors,
  Stethoscope,
  Users,
  XCircle,
} from "lucide-react";

import {
  getHospitalDashboard,
} from "../../api/hospitalApi";

import type {
  HospitalDashboardStats,
} from "../../api/hospitalApi";

import {
  getHospitalAppointments,
} from "../../api/appointmentApi";

import {
  getHospitalSurgeryBookings,
  updateSurgeryBookingStatus,
} from "../../api/surgeryBookingApi";

import type {
  SurgeryBooking,
} from "../../api/surgeryBookingApi";

import type {
  Hospital,
} from "../../types/hospital";

import { Button } from "../../components/ui/Button";
import { PageHeader } from "../../components/ui/SectionHeading";
import { StatCard } from "../../components/ui/StatCard";
import { StatusBadge } from "../../components/ui/Badge";
import { formatCurrency } from "../../utils/formatCurrency";


// ==========================================
// TYPES
// ==========================================

interface HospitalAppointment {
  id: string;
  date: string;
  reason?: string | null;
  notes?: string | null;
  status: string;
  appointmentFee?: number | null;

  user?: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
  };

  doctor?: {
    id: string;
    specialization?: string;
    user?: {
      id: string;
      name: string;
      email: string;
    };
  };
}

interface AppointmentsResponse {
  success: boolean;
  count: number;
  appointments: HospitalAppointment[];
}

interface SurgeryBookingsResponse {
  success: boolean;
  count: number;
  bookings: SurgeryBooking[];
}

interface DateTimeParts {
  date: string;
  time: string;
}

function getErrorMessage(err: unknown, fallback: string): string {
  if (axios.isAxiosError(err)) {
    const message = (
      err.response?.data as { message?: string } | undefined
    )?.message;

    if (message) {
      return message;
    }
  }

  if (err instanceof Error && err.message) {
    return err.message;
  }

  return fallback;
}

function formatDateTime(value: string): DateTimeParts {
  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return { date: "—", time: "" };
  }

  return {
    date: parsed.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    time: parsed.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}


// ==========================================
// COMPONENT
// ==========================================

export default function HospitalDashboardPage() {
  const [hospital, setHospital] = useState<Hospital | null>(null);
  const [stats, setStats] = useState<HospitalDashboardStats | null>(null);
  const [appointments, setAppointments] = useState<HospitalAppointment[]>([]);
  const [bookings, setBookings] = useState<SurgeryBooking[]>([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<{
    bookingId: string;
    message: string;
  } | null>(null);


  // ==========================================
  // LOAD DATA
  // ==========================================

  const loadDashboard = useCallback(async () => {
    try {
      const [
        dashboardResponse,
        appointmentsResponse,
        bookingsResponse,
      ] = await Promise.all([
        getHospitalDashboard(),
        getHospitalAppointments(),
        getHospitalSurgeryBookings(),
      ]);

      setHospital(dashboardResponse.hospital);
      setStats(dashboardResponse.dashboard);

      const appointmentData = appointmentsResponse as AppointmentsResponse;
      const bookingData = bookingsResponse as SurgeryBookingsResponse;

      setAppointments(appointmentData.appointments ?? []);
      setBookings(bookingData.bookings ?? []);
      setError("");
    } catch (err: unknown) {
      setError(
        getErrorMessage(err, "Unable to load your hospital dashboard."),
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadDashboard();
  }, [loadDashboard]);


  // ==========================================
  // REFRESH
  // ==========================================

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadDashboard();
    setRefreshing(false);
  };


  // ==========================================
  // UPDATE SURGERY BOOKING STATUS
  // ==========================================

  const handleBookingStatus = async (
    bookingId: string,
    status: SurgeryBooking["status"],
  ) => {
    try {
      setUpdatingId(bookingId);
      setActionError(null);
      setError("");

      const response = (await updateSurgeryBookingStatus(bookingId, status)) as {
        booking?: SurgeryBooking;
      };

      if (response.booking) {
        const updated = response.booking;
        setBookings((previous) =>
          previous.map((item) =>
            item.id === bookingId
              ? { ...item, ...updated, user: updated.user ?? item.user }
              : item,
          ),
        );
      }

      await loadDashboard();
    } catch (err: unknown) {
      setActionError({
        bookingId,
        message: getErrorMessage(
          err,
          "Unable to update the surgery booking.",
        ),
      });
    } finally {
      setUpdatingId(null);
    }
  };


  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3 text-slate-600">
          <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
          <span>Loading hospital dashboard...</span>
        </div>
      </main>
    );
  }


  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <main className="cv-fade-in min-h-screen bg-slate-50">
      <PageHeader
        eyebrow="Hospital portal"
        title={hospital?.name || "Hospital Dashboard"}
        subtitle={
          hospital
            ? `Manage everything happening at ${hospital.name}.`
            : "Manage your doctors, appointments, surgeries and hospital profile."
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => void handleRefresh()}
            disabled={refreshing}
          >
            <RefreshCw
              className={refreshing ? "h-4 w-4 animate-spin" : "h-4 w-4"}
            />
            {refreshing ? "Refreshing..." : "Refresh"}
          </Button>

          {hospital && (
            <Link
              to={`/hospitals/${hospital.id}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <Building2 className="h-4 w-4" />
              View public profile
            </Link>
          )}
        </div>
      </PageHeader>

      <div className="cv-container space-y-8 py-10">
        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        {!hospital && !error && (
          <div className="cv-card p-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <Building2 className="h-7 w-7" />
            </div>
            <p className="mt-4 font-semibold text-slate-800">
              No hospital assigned
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Contact an administrator to link your account to a hospital.
            </p>
          </div>
        )}

        {hospital && stats && (
          <>
            {/* ================================= */}
            {/* STATS */}
            {/* ================================= */}

            <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                icon={Stethoscope}
                label="Doctors"
                value={stats.totalDoctors}
                accent="brand"
              />
              <StatCard
                icon={Users}
                label="Patients"
                value={stats.totalPatients}
                accent="sky"
              />
              <StatCard
                icon={CalendarDays}
                label="Appointments"
                value={stats.totalAppointments}
                accent="navy"
              />
              <StatCard
                icon={Clock}
                label="Pending Appointments"
                value={stats.pendingAppointments}
                accent="amber"
              />
              <StatCard
                icon={CheckCircle}
                label="Confirmed Appointments"
                value={stats.confirmedAppointments}
                accent="brand"
              />
              <StatCard
                icon={Scissors}
                label="Surgery Bookings"
                value={stats.totalSurgeryBookings}
                accent="sky"
              />
              <StatCard
                icon={Activity}
                label="Completed Surgeries"
                value={stats.completedSurgeryBookings}
                accent="navy"
              />
              <StatCard
                icon={IndianRupee}
                label="Surgery Revenue"
                value={formatCurrency(stats.surgeryRevenue)}
                accent="brand"
              />
            </section>


            {/* ================================= */}
            {/* HOSPITAL DETAILS */}
            {/* ================================= */}

            <section className="cv-card overflow-hidden p-0">
              <div className="border-b border-slate-100 p-6">
                <p className="cv-eyebrow">Hospital profile</p>
                <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
                  {hospital.name}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Your hospital&apos;s registered details.
                </p>
              </div>

              <div className="grid gap-6 p-6 md:grid-cols-2">
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-sm text-slate-600">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>
                      {hospital.address}
                      {hospital.city ? `, ${hospital.city}` : ""}
                    </span>
                  </div>

                  {hospital.phone && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <Phone className="h-4 w-4 shrink-0 text-brand-600" />
                      <span>{hospital.phone}</span>
                    </div>
                  )}

                  {hospital.email && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <Mail className="h-4 w-4 shrink-0 text-brand-600" />
                      <span>{hospital.email}</span>
                    </div>
                  )}

                  {hospital.website && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <Globe className="h-4 w-4 shrink-0 text-brand-600" />
                      <span className="truncate">{hospital.website}</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <Detail label="Type" value={hospital.type} />
                  <Detail label="Accreditation" value={hospital.accreditation} />
                  <Detail label="Beds" value={hospital.beds} />
                  <Detail label="Departments" value={hospital.departments} />
                  <Detail label="Rating" value={hospital.rating} />
                  <Detail label="OPD Hours" value={hospital.opdHours} />
                </div>
              </div>

              {(hospital.specialities?.length || hospital.facilities?.length) ? (
                <div className="space-y-4 border-t border-slate-100 p-6">
                  {hospital.specialities && hospital.specialities.length > 0 && (
                    <ChipRow
                      title="Specialities"
                      items={hospital.specialities}
                    />
                  )}
                  {hospital.facilities && hospital.facilities.length > 0 && (
                    <ChipRow
                      title="Facilities"
                      items={hospital.facilities}
                    />
                  )}
                </div>
              ) : null}
            </section>


            {/* ================================= */}
            {/* DOCTORS */}
            {/* ================================= */}

            <section className="cv-card overflow-hidden p-0">
              <div className="border-b border-slate-100 p-6">
                <p className="cv-eyebrow">Medical team</p>
                <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
                  Doctors
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Doctors associated with your hospital.
                </p>
              </div>

              {!hospital.doctors || hospital.doctors.length === 0 ? (
                <EmptyRow
                  icon={Stethoscope}
                  title="No doctors yet"
                  description="Doctors assigned to this hospital will appear here."
                />
              ) : (
                <div className="grid gap-4 p-6 sm:grid-cols-2 xl:grid-cols-3">
                  {hospital.doctors.map((doctor) => (
                    <div
                      key={doctor.id}
                      className="rounded-2xl border border-slate-100 bg-white p-4 transition hover:border-brand-200 hover:shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 font-bold text-brand-700">
                          {doctor.user?.name?.charAt(0)?.toUpperCase() || "D"}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-900">
                            {doctor.user?.name || "Doctor"}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {doctor.specialization || "Specialist"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
                        <span>{doctor.experienceYrs} yrs exp</span>
                        <span className="font-semibold text-brand-700">
                          {formatCurrency(doctor.consultationFee)}
                        </span>
                      </div>

                      <Link
                        to={`/doctors/${doctor.id}`}
                        className="mt-3 inline-block text-xs font-semibold text-brand-700 hover:text-brand-800"
                      >
                        View profile →
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </section>


            {/* ================================= */}
            {/* APPOINTMENTS */}
            {/* ================================= */}

            <section className="cv-card overflow-hidden p-0">
              <div className="border-b border-slate-100 p-6">
                <p className="cv-eyebrow">Schedule</p>
                <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
                  Appointments
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  All appointments booked with your doctors.
                </p>
              </div>

              {appointments.length === 0 ? (
                <EmptyRow
                  icon={CalendarDays}
                  title="No appointments"
                  description="Appointments booked with your doctors will appear here."
                />
              ) : (
                <div className="divide-y divide-slate-100">
                  {appointments.map((appointment) => {
                    const when = formatDateTime(appointment.date);

                    return (
                      <div
                        key={appointment.id}
                        className="flex flex-col gap-4 p-6 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900">
                            {appointment.user?.name || "Unknown Patient"}
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            with {appointment.doctor?.user?.name || "Doctor"}
                            {appointment.doctor?.specialization
                              ? ` · ${appointment.doctor.specialization}`
                              : ""}
                          </p>
                          {appointment.reason && (
                            <p className="mt-1 truncate text-xs text-slate-400">
                              {appointment.reason}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-2">
                          <div className="text-right">
                            <p className="text-sm font-semibold text-slate-700">
                              {when.date}
                            </p>
                            <p className="text-xs text-slate-400">{when.time}</p>
                          </div>
                          <StatusBadge status={appointment.status} />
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

            <section className="cv-card overflow-hidden p-0">
              <div className="border-b border-slate-100 p-6">
                <p className="cv-eyebrow">Surgical care</p>
                <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
                  Surgery Bookings
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Review and update surgery bookings for your hospital.
                </p>
              </div>

              {bookings.length === 0 ? (
                <EmptyRow
                  icon={Scissors}
                  title="No surgery bookings"
                  description="Surgery bookings made at your hospital will appear here."
                />
              ) : (
                <div className="divide-y divide-slate-100">
                  {bookings.map((booking) => {
                    const when = formatDateTime(booking.date);
                    const isUpdating = updatingId === booking.id;

                    return (
                      <div
                        key={booking.id}
                        className="flex flex-col gap-4 p-6 transition hover:bg-slate-50 lg:flex-row lg:items-center lg:justify-between"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900">
                            {booking.surgery?.name || "Surgery"}
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            {booking.user?.name || "Patient"}
                            {booking.surgery?.category
                              ? ` · ${booking.surgery.category}`
                              : ""}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {when.date} · {formatCurrency(booking.amount)}
                          </p>
                        </div>

                        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                          <StatusBadge status={booking.status} />

                          <div className="flex flex-wrap gap-2">
                            {booking.status === "PENDING" && (
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                disabled={isUpdating}
                                onClick={() =>
                                  handleBookingStatus(booking.id, "CONFIRMED")
                                }
                              >
                                <CheckCircle className="h-4 w-4" />
                                Confirm
                              </Button>
                            )}

                            {booking.status === "CONFIRMED" && (
                              <Button
                                type="button"
                                size="sm"
                                variant="primary"
                                disabled={isUpdating}
                                onClick={() =>
                                  handleBookingStatus(booking.id, "COMPLETED")
                                }
                              >
                                <Activity className="h-4 w-4" />
                                Complete
                              </Button>
                            )}

                            {(booking.status === "PENDING" ||
                              booking.status === "CONFIRMED") && (
                              <Button
                                type="button"
                                size="sm"
                                variant="danger"
                                disabled={isUpdating}
                                onClick={() =>
                                  handleBookingStatus(booking.id, "CANCELLED")
                                }
                              >
                                <XCircle className="h-4 w-4" />
                                Cancel
                              </Button>
                            )}

                            {isUpdating && (
                              <span className="inline-flex items-center text-xs text-slate-400">
                                <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" />
                                Saving
                              </span>
                            )}
                          </div>

                          {actionError?.bookingId === booking.id && (
                            <p className="max-w-xs text-xs font-medium text-red-600">
                              {actionError.message}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}


// ==========================================
// SMALL PRESENTATIONAL HELPERS
// ==========================================

function Detail({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="mt-1 font-medium text-slate-700">
        {value === null || value === undefined || value === ""
          ? "—"
          : value}
      </p>
    </div>
  );
}

function ChipRow({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {title}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="cv-chip bg-brand-50 text-brand-700 ring-1 ring-brand-100"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function EmptyRow({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof CalendarDays;
  title: string;
  description: string;
}) {
  return (
    <div className="p-10 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
        <Icon className="h-7 w-7" />
      </div>
      <p className="mt-4 font-semibold text-slate-800">{title}</p>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  );
}
