import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import axios from "axios";

import {
  Building2,
  CheckCircle,
  Loader2,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  UserMinus,
  UserX,
  Users,
} from "lucide-react";

import {
  assignHospitalAdmin,
  getAdminHospitals,
  getHospitalAdminUsers,
  removeHospitalAdmin,
} from "../../api/adminApi";

import type {
  AdminHospital,
  AdminUser,
} from "../../api/adminApi";

import { Button } from "../../components/ui/Button";
import { PageHeader } from "../../components/ui/SectionHeading";
import { StatCard } from "../../components/ui/StatCard";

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

export default function AdminDashboardPage() {
  const [hospitals, setHospitals] = useState<AdminHospital[]>([]);
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [busyHospitalId, setBusyHospitalId] = useState<string | null>(null);
  const [selection, setSelection] = useState<Record<string, string>>({});


  // ==========================================
  // LOAD DATA
  // ==========================================

  const loadData = useCallback(async () => {
    try {
      const [hospitalsResponse, usersResponse] = await Promise.all([
        getAdminHospitals(),
        getHospitalAdminUsers(),
      ]);

      setHospitals(hospitalsResponse.hospitals ?? []);
      setAdminUsers(usersResponse.users ?? []);
      setError("");
    } catch (err: unknown) {
      setError(
        getErrorMessage(err, "Unable to load hospitals and administrators."),
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadData();
  }, [loadData]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };


  // ==========================================
  // DERIVED DATA
  // ==========================================

  const assignedAdminIds = useMemo(() => {
    return new Set(
      hospitals
        .map((hospital) => hospital.admin?.id)
        .filter((id): id is string => Boolean(id)),
    );
  }, [hospitals]);

  const availableAdmins = useMemo(() => {
    return adminUsers.filter((user) => !assignedAdminIds.has(user.id));
  }, [adminUsers, assignedAdminIds]);

  const assignedCount = useMemo(
    () => hospitals.filter((hospital) => Boolean(hospital.admin)).length,
    [hospitals],
  );

  const unassignedCount = hospitals.length - assignedCount;


  // ==========================================
  // ASSIGN / REPLACE
  // ==========================================

  const handleAssign = async (hospital: AdminHospital) => {
    const adminUserId = selection[hospital.id];

    if (!adminUserId) {
      setError("Select a hospital administrator first.");
      return;
    }

    const isReplacing = Boolean(hospital.admin);

    if (
      isReplacing &&
      !window.confirm(
        `Replace ${hospital.admin?.name} as administrator of ${hospital.name}?`,
      )
    ) {
      return;
    }

    try {
      setBusyHospitalId(hospital.id);
      setError("");

      await assignHospitalAdmin(hospital.id, adminUserId, isReplacing);
      await loadData();

      setSelection((current) => {
        const next = { ...current };
        delete next[hospital.id];
        return next;
      });
    } catch (err: unknown) {
      setError(
        getErrorMessage(err, "Unable to assign the hospital administrator."),
      );
    } finally {
      setBusyHospitalId(null);
    }
  };


  // ==========================================
  // REMOVE
  // ==========================================

  const handleRemove = async (hospital: AdminHospital) => {
    if (
      !window.confirm(
        `Remove ${hospital.admin?.name} as administrator of ${hospital.name}?`,
      )
    ) {
      return;
    }

    try {
      setBusyHospitalId(hospital.id);
      setError("");

      await removeHospitalAdmin(hospital.id);
      await loadData();
    } catch (err: unknown) {
      setError(
        getErrorMessage(err, "Unable to remove the hospital administrator."),
      );
    } finally {
      setBusyHospitalId(null);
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
          <span>Loading admin dashboard...</span>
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
        eyebrow="Platform administration"
        title="Admin Dashboard"
        subtitle="Manage hospitals and their one-to-one hospital administrator assignments."
      >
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
      </PageHeader>

      <div className="cv-container space-y-8 py-10">
        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        {/* ================================= */}
        {/* STATS */}
        {/* ================================= */}

        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={Building2}
            label="Hospitals"
            value={hospitals.length}
            accent="brand"
          />
          <StatCard
            icon={CheckCircle}
            label="With Administrator"
            value={assignedCount}
            accent="sky"
          />
          <StatCard
            icon={UserX}
            label="Without Administrator"
            value={unassignedCount}
            accent="amber"
          />
          <StatCard
            icon={Users}
            label="Available Admins"
            value={availableAdmins.length}
            accent="navy"
          />
        </section>


        {/* ================================= */}
        {/* HOSPITALS */}
        {/* ================================= */}

        <section className="cv-card overflow-hidden p-0">
          <div className="border-b border-slate-100 p-6">
            <p className="cv-eyebrow">Assignments</p>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
              Hospitals
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Each hospital can have exactly one administrator, and each
              administrator can manage exactly one hospital.
            </p>
          </div>

          {hospitals.length === 0 ? (
            <div className="p-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <Building2 className="h-7 w-7" />
              </div>
              <p className="mt-4 font-semibold text-slate-800">
                No hospitals
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Create a hospital to start assigning administrators.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {hospitals.map((hospital) => {
                const busy = busyHospitalId === hospital.id;
                const selectedValue = selection[hospital.id] ?? "";

                return (
                  <div key={hospital.id} className="p-6">
                    <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                      <div className="flex min-w-0 items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 font-bold text-brand-700">
                          {hospital.name.charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-900">
                            {hospital.name}
                          </p>
                          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                            <MapPin className="h-3.5 w-3.5" />
                            {hospital.city}
                          </p>
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                            <Stethoscope className="h-3.5 w-3.5" />
                            {hospital._count?.doctors ?? 0} doctors
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
                        <div className="min-w-[220px]">
                          {hospital.admin ? (
                            <div className="flex items-center gap-3 rounded-xl bg-emerald-50 px-4 py-3">
                              <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" />
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-emerald-800">
                                  {hospital.admin.name}
                                </p>
                                <p className="truncate text-xs text-emerald-700">
                                  {hospital.admin.email}
                                </p>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center gap-3 rounded-xl bg-amber-50 px-4 py-3">
                              <UserX className="h-5 w-5 shrink-0 text-amber-600" />
                              <p className="text-sm font-semibold text-amber-800">
                                No administrator assigned
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                          <select
                            value={selectedValue}
                            onChange={(event) =>
                              setSelection((current) => ({
                                ...current,
                                [hospital.id]: event.target.value,
                              }))
                            }
                            className="cv-input min-w-[200px]"
                            disabled={busy}
                          >
                            <option value="">
                              {hospital.admin
                                ? "Select replacement"
                                : "Select administrator"}
                            </option>
                            {availableAdmins.map((admin) => (
                              <option key={admin.id} value={admin.id}>
                                {admin.name} ({admin.email})
                              </option>
                            ))}
                          </select>

                          <Button
                            type="button"
                            variant={hospital.admin ? "outline" : "primary"}
                            disabled={busy || !selectedValue}
                            onClick={() => void handleAssign(hospital)}
                          >
                            {busy ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <UserCheck className="h-4 w-4" />
                            )}
                            {hospital.admin ? "Replace" : "Assign"}
                          </Button>

                          {hospital.admin && (
                            <Button
                              type="button"
                              variant="danger"
                              disabled={busy}
                              onClick={() => void handleRemove(hospital)}
                            >
                              <UserMinus className="h-4 w-4" />
                              Remove
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>


        {/* ================================= */}
        {/* HOSPITAL ADMIN ACCOUNTS */}
        {/* ================================= */}

        <section className="cv-card overflow-hidden p-0">
          <div className="border-b border-slate-100 p-6">
            <p className="cv-eyebrow">Accounts</p>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
              Hospital Administrators
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Users with the HOSPITAL_ADMIN role and their current assignment.
            </p>
          </div>

          {adminUsers.length === 0 ? (
            <div className="p-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <p className="mt-4 font-semibold text-slate-800">
                No hospital administrators
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Assign the HOSPITAL_ADMIN role to a user before assigning them
                to a hospital.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 p-6 sm:grid-cols-2 xl:grid-cols-3">
              {adminUsers.map((admin) => {
                const assignedHospital = hospitals.find(
                  (hospital) => hospital.admin?.id === admin.id,
                );

                return (
                  <div
                    key={admin.id}
                    className="rounded-2xl border border-slate-100 bg-white p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-50 font-bold text-navy-700">
                        {admin.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900">
                          {admin.name}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {admin.email}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-xs font-medium text-slate-500">
                      {assignedHospital
                        ? `Manages ${assignedHospital.name}`
                        : "Not assigned to a hospital"}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
