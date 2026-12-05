export function normalizeRole(role?: string | null): string {
  return (role ?? "").trim().toUpperCase();
}

export function getDashboardPath(role?: string | null): string {
  switch (normalizeRole(role)) {
    case "ADMIN":
      return "/admin/dashboard";
    case "DOCTOR":
      return "/doctor/dashboard";
    case "HOSPITAL_ADMIN":
      return "/hospital/dashboard";
    case "PATIENT":
      return "/patient/dashboard";
    default:
      return "/";
  }
}

export function hasDashboard(role?: string | null): boolean {
  return getDashboardPath(role) !== "/";
}
