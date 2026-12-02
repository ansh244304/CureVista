import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Activity, ChevronDown, LayoutDashboard, LogOut, Menu, User as UserIcon, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { cn } from "../../utils/cn";

const NAV_ITEMS = [
  { label: "Hospitals", href: "/hospitals" },
  { label: "Doctors", href: "/doctors" },
  { label: "Surgeries", href: "/surgeries" },
  { label: "Appointments", href: "/appointments" },
  { label: "Video Consult", href: "/video-consult", live: true },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const dashboardPath = user?.role === "doctor" ? "/doctor/dashboard" : "/patient/dashboard";

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      setDropdownOpen(false);
      setMobileOpen(false);
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "relative rounded-lg px-3 py-2 text-sm font-medium transition duration-200",
      isActive ? "text-brand-700" : "text-slate-600 hover:bg-brand-50/60 hover:text-slate-900",
    );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-lg">
      <div className="cv-container">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-[0_6px_16px_-6px_rgba(13,148,136,0.6)]">
              <Activity className="h-5 w-5 text-white" strokeWidth={2.4} />
            </span>
            <span className="font-display text-[21px] font-extrabold tracking-tight text-navy-900">
              Cure<span className="text-brand-600">Vista</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.label} to={item.href} className={navLinkClass}>
                {({ isActive }) => (
                  <>
                    {item.live && (
                      <span className="mr-1.5 inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500 align-middle">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                      </span>
                    )}
                    {item.label}
                    {isActive && (
                      <span className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-brand-600" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {isAuthenticated ? (
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-2.5 transition hover:border-brand-200 hover:bg-brand-50/50"
                >
                  {user?.image ? (
                    <img src={user.image} alt={user.name} className="h-8 w-8 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                      {user?.name?.charAt(0)?.toUpperCase() || <UserIcon className="h-4 w-4" />}
                    </span>
                  )}
                  <span className="max-w-[110px] truncate text-sm font-semibold text-slate-800">{user?.name}</span>
                  <ChevronDown className={cn("h-4 w-4 text-slate-400 transition", dropdownOpen && "rotate-180")} />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1.5 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.25)] cv-fade-in">
                    <div className="border-b border-slate-100 px-4 pb-2.5 pt-1.5">
                      <p className="truncate text-sm font-semibold text-slate-900">{user?.name}</p>
                      <p className="truncate text-xs capitalize text-slate-400">{user?.role || "member"}</p>
                    </div>
                    <Link
                      to="/profile"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-brand-50 hover:text-brand-700"
                    >
                      <UserIcon className="h-4 w-4" /> Profile
                    </Link>
                    <Link
                      to={dashboardPath}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-brand-50 hover:text-brand-700"
                    >
                      <LayoutDashboard className="h-4 w-4" /> Dashboard
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 border-t border-slate-100 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" /> Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900">
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgba(13,148,136,0.6)] transition hover:bg-brand-700"
                >
                  Get started
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-navy-900 transition hover:bg-slate-100 lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden cv-fade-in">
          <nav className="cv-container flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.label}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 rounded-xl px-3 py-3 text-[15px] font-medium transition",
                    isActive ? "bg-brand-50 text-brand-700" : "text-slate-700 hover:bg-slate-50",
                  )
                }
              >
                {item.live && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
                {item.label}
              </NavLink>
            ))}

            <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-4">
              {isAuthenticated ? (
                <>
                  <Link to="/profile" className="cv-btn-outline w-full">
                    Profile
                  </Link>
                  <Link to={dashboardPath} className="cv-btn-outline w-full">
                    Dashboard
                  </Link>
                  <button type="button" onClick={handleLogout} className="cv-btn-danger w-full">
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="cv-btn-outline w-full">
                    Sign in
                  </Link>
                  <Link to="/signup" className="cv-btn w-full">
                    Get started
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
