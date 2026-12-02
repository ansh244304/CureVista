// src/pages/Auth/LoginPage.tsx

import { type FormEvent, useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Building2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Star,
  Video,
  Wallet,
} from "lucide-react";

import { login } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";

const TRUST_ITEMS = [
  {
    icon: BadgeCheck,
    title: "Verified doctors",
    description: "Every profile is credential-checked before it goes live.",
  },
  {
    icon: Video,
    title: "Secure video consults",
    description: "End-to-end encrypted sessions from anywhere.",
  },
  {
    icon: Wallet,
    title: "Transparent pricing",
    description: "Know the full cost before you ever book.",
  },
];

export default function LoginPage() {
  const navigate = useNavigate();

  const { refetchSession } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (loading) return;

    try {
      setLoading(true);
      setError("");

      const cleanEmail = email.trim();

      if (!cleanEmail) {
        setError("Please enter your email.");
        return;
      }

      if (!password) {
        setError("Please enter your password.");
        return;
      }

      const loginResponse = await login({
        email: cleanEmail,
        password,
      });

      const authenticatedUser = await refetchSession();

      const sessionUser = authenticatedUser ?? loginResponse?.user;
      const role = sessionUser?.role?.toLowerCase();

      if (role === "doctor") {
        navigate("/doctor/dashboard", {
          replace: true,
        });
      } else if (role === "patient") {
        navigate("/patient/dashboard", {
          replace: true,
        });
      } else {
        // Fallback
        navigate("/patient/dashboard", {
          replace: true,
        });
      }
    } catch (err: unknown) {
      console.error("LOGIN ERROR:", err);

      let message = "Invalid email or password.";

      if (
        err &&
        typeof err === "object" &&
        "response" in err
      ) {
        const response = (
          err as {
            response?: {
              data?: {
                message?: string;
              };
            };
          }
        ).response;

        message =
          response?.data?.message ||
          message;
      } else if (
        err instanceof Error &&
        err.message
      ) {
        message = err.message;
      }

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cv-fade-in grid min-h-screen bg-slate-50 lg:grid-cols-2">
      {/* ==========================================
          LEFT — BRAND PANEL
      ========================================== */}

      <BrandPanel />

      {/* ==========================================
          RIGHT — LOGIN FORM
      ========================================== */}

      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          {/* MOBILE LOGO */}

          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-[0_6px_16px_-6px_rgba(13,148,136,0.6)]">
              <Activity className="h-5 w-5 text-white" strokeWidth={2.4} />
            </span>
            <span className="font-display text-[21px] font-extrabold tracking-tight text-navy-900">
              Cure<span className="text-brand-600">Vista</span>
            </span>
          </div>

          {/* HEADER */}

          <div className="mb-8">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-navy-900">
              Welcome back
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Login to your CureVista account
            </p>
          </div>

          {/* ERROR */}

          {error && (
            <div className="mb-6 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* FORM */}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* ======================================
                EMAIL
            ====================================== */}

            <div>
              <label htmlFor="email" className="cv-label">
                Email
              </label>

              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  placeholder="you@example.com"
                  disabled={loading}
                  className="cv-input pl-11"
                />
              </div>
            </div>

            {/* ======================================
                PASSWORD
            ====================================== */}

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="password" className="cv-label mb-0">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm font-semibold text-brand-700 transition hover:text-brand-800"
                >
                  Forgot?
                </Link>
              </div>

              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                <input
                  id="password"
                  name="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="Enter password"
                  disabled={loading}
                  className="cv-input pl-11 pr-11"
                />

                <button
                  type="button"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* ======================================
                LOGIN BUTTON
            ====================================== */}

            <button
              type="submit"
              disabled={loading}
              className="cv-btn w-full py-3.5"
            >
              {loading
                ? "Logging in..."
                : "Login"}

              {!loading && (
                <ArrowRight className="h-4 w-4" />
              )}
            </button>
          </form>

          {/* ======================================
              SIGN UP
          ====================================== */}

          <p className="mt-7 text-center text-sm text-slate-500">
            Don't have an account?{" "}

            <Link
              to="/signup"
              className="font-semibold text-brand-700 transition hover:text-brand-800"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ==================================================
   BRAND PANEL
================================================== */

function BrandPanel() {
  return (
    <div className="relative hidden overflow-hidden bg-gradient-to-br from-navy-900 via-navy-950 to-brand-950 lg:flex lg:flex-col lg:justify-between lg:p-14">
      {/* RADIAL GLOWS */}

      <div className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-brand-500/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-brand-400/15 blur-3xl" />

      {/* ECG LINE */}

      <svg
        className="cv-ecg pointer-events-none absolute inset-x-0 top-1/2 h-44 w-full -translate-y-1/2 text-brand-400/30"
        viewBox="0 0 500 160"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 80 L110 80 L140 30 L175 130 L205 10 L235 80 L500 80"
          stroke="currentColor"
          strokeWidth="2.5"
        />
      </svg>

      {/* LOGO */}

      <div className="relative flex items-center gap-2.5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-[0_6px_16px_-6px_rgba(13,148,136,0.7)]">
          <Activity className="h-5 w-5 text-white" strokeWidth={2.4} />
        </span>

        <span className="font-display text-2xl font-extrabold tracking-tight text-white">
          Cure<span className="text-brand-300">Vista</span>
        </span>
      </div>

      {/* HEADLINE + TRUST */}

      <div className="relative max-w-md">
        <p className="cv-eyebrow text-brand-300">
          Healthcare, reimagined
        </p>

        <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-white">
          Your health, in one secure place.
        </h2>

        <p className="mt-4 text-[15px] leading-7 text-white/70">
          Book verified doctors, compare treatment costs, and consult by video —
          all from a single account.
        </p>

        <ul className="mt-8 space-y-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-brand-300">
                  <Icon className="h-4 w-4" strokeWidth={2.2} />
                </span>

                <span>
                  <span className="block text-sm font-semibold text-white">
                    {item.title}
                  </span>

                  <span className="block text-[13px] leading-5 text-white/60">
                    {item.description}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* FLOATING STAT CHIPS */}

      <div className="relative flex flex-wrap gap-3">
        <div className="cv-float flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur">
          <Star className="h-4 w-4 text-gold-400" fill="currentColor" />

          <span className="text-sm font-semibold text-white">4.9</span>

          <span className="text-sm text-white/60">average rating</span>
        </div>

        <div className="cv-float flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur [animation-delay:800ms]">
          <Building2 className="h-4 w-4 text-brand-300" />

          <span className="text-sm font-semibold text-white">500+</span>

          <span className="text-sm text-white/60">hospitals</span>
        </div>
      </div>
    </div>
  );
}
