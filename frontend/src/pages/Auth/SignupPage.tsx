// src/pages/Auth/SignupPage.tsx

import { useState } from "react";
import type { FormEvent } from "react";

import { Link, useNavigate } from "react-router-dom";

import { Activity, Hospital, Lock, Mail, ShieldCheck, Stethoscope, User, Users } from "lucide-react";

import { signup } from "../../api/authApi";
import { Field, Input } from "../../components/ui/Input";

const NETWORK_NODES = [
  { icon: Hospital, label: "Hospital", left: "66%", top: "12%" },
  { icon: Stethoscope, label: "Doctor", left: "72%", top: "64%" },
  { icon: Users, label: "Patient", left: "6%", top: "52%" },
];

const FLOAT_DELAYS = ["", "[animation-delay:600ms]", "[animation-delay:1200ms]"];

export default function SignupPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      await signup({ name: name.trim(), email: email.trim(), password });

      navigate("/login", { replace: true });
    } catch (err: unknown) {
      console.error(err);

      const responseData =
        err && typeof err === "object" && "response" in err
          ? (err.response as { data?: { message?: string } } | undefined)?.data
          : undefined;

      setError(responseData?.message || "Unable to create account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cv-fade-in grid min-h-screen bg-slate-50 lg:grid-cols-2">
      {/* LEFT — hospital network panel */}
      <NetworkPanel />

      {/* RIGHT — form */}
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

          <div className="mb-8">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-navy-900">
              Create account
            </h1>

            <p className="mt-2 text-sm text-slate-500">Join CureVista today</p>
          </div>

          {error && (
            <div className="mb-6 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Field label="Name" htmlFor="name">
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <Input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  disabled={loading}
                  className="pl-11"
                />
              </div>
            </Field>

            <Field label="Email" htmlFor="email">
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <Input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  disabled={loading}
                  className="pl-11"
                />
              </div>
            </Field>

            <Field label="Password" htmlFor="password">
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create password"
                  disabled={loading}
                  className="pl-11"
                />
              </div>
            </Field>

            <Field label="Confirm password" htmlFor="confirmPassword">
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <Input
                  id="confirmPassword"
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat password"
                  disabled={loading}
                  className="pl-11"
                />
              </div>
            </Field>

            <button type="submit" disabled={loading} className="cv-btn w-full py-3.5">
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-brand-700 transition hover:text-brand-800">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- HOSPITAL CONNECT PANEL ---------------- */

function NetworkPanel() {
  return (
    <div className="relative hidden overflow-hidden bg-gradient-to-br from-navy-900 via-navy-950 to-brand-950 lg:flex lg:flex-col lg:justify-between lg:p-14">
      {/* RADIAL GLOWS */}

      <div className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-brand-500/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-brand-400/15 blur-3xl" />

      {/* LOGO */}

      <div className="relative flex items-center gap-2.5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-[0_6px_16px_-6px_rgba(13,148,136,0.7)]">
          <Activity className="h-5 w-5 text-white" strokeWidth={2.4} />
        </span>

        <span className="font-display text-2xl font-extrabold tracking-tight text-white">
          Cure<span className="text-brand-300">Vista</span>
        </span>
      </div>

      {/* NETWORK SCENE */}

      <div className="relative flex flex-1 items-center justify-center">
        <div className="relative h-80 w-80">
          <svg
            className="absolute inset-0 h-full w-full text-brand-400/40"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
          >
            <line x1="50" y1="50" x2="66" y2="12" stroke="currentColor" strokeWidth="0.5" />
            <line x1="50" y1="50" x2="72" y2="64" stroke="currentColor" strokeWidth="0.5" />
            <line x1="50" y1="50" x2="6" y2="52" stroke="currentColor" strokeWidth="0.5" />
          </svg>

          {/* central node */}

          <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-white shadow-[0_40px_80px_-20px_rgba(2,10,20,0.65)]">
            <Hospital className="h-9 w-9 text-brand-600" strokeWidth={1.8} />
          </div>

          {/* satellite nodes */}

          {NETWORK_NODES.map((node, i) => {
            const Icon = node.icon;

            return (
              <div
                key={node.label}
                className={`cv-float absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-navy-950 shadow-[0_16px_32px_-10px_rgba(2,10,20,0.7)] ${FLOAT_DELAYS[i]}`}
                style={{ left: node.left, top: node.top }}
                title={node.label}
              >
                <span className="flex h-14 w-14 items-center justify-center">
                  <Icon className="h-5 w-5 text-brand-300" />
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* TRUST + QUOTE */}

      <div className="relative">
        <div className="mb-4 flex items-center gap-2.5 text-white/80">
          <ShieldCheck className="h-5 w-5 text-brand-300" />
          <p className="text-sm font-semibold">500+ hospitals already connected</p>
        </div>

        <p className="max-w-sm text-lg leading-8 text-white/75">
          "One account, every hospital in the network — no separate logins per
          clinic."
        </p>

        <p className="mt-3 text-sm text-white/50">— Verified patient, City Care Hospital</p>
      </div>
    </div>
  );
}
