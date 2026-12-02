import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Link } from "react-router-dom";
import { Activity, ArrowLeft, KeyRound, Mail, Send } from "lucide-react";
import { requestPasswordReset } from "../../api/authApi";
import axios from "axios";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true); setError(""); setStatus("");
    try {
      await requestPasswordReset(email.trim(), `${window.location.origin}/reset-password`);
      setStatus("If an account exists for this email, a password reset link has been sent.");
    } catch (requestError: unknown) {
      console.error("PASSWORD RESET REQUEST ERROR:", requestError);
      setError(axios.isAxiosError(requestError) ? requestError.response?.data?.message ?? "Unable to send the reset email." : "Unable to send the reset email.");
    } finally { setLoading(false); }
  }

  return (
    <AuthShell title="Reset your password" subtitle="We will email you a secure verification link." icon={<KeyRound className="h-6 w-6" />}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="cv-label" htmlFor="email">Email address</label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input id="email" required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="cv-input pl-11" />
          </div>
        </div>
        {status && <p className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-700">{status}</p>}
        {error && <p className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        <button disabled={loading} className="cv-btn w-full py-3.5">
          {loading ? "Sending..." : "Send reset link"} {!loading && <Send className="h-4 w-4" />}
        </button>
        <Link className="flex items-center justify-center gap-2 text-sm font-semibold text-brand-700 transition hover:text-brand-800" to="/login">
          <ArrowLeft className="h-4 w-4" /> Back to login
        </Link>
      </form>
    </AuthShell>
  );
}

function AuthShell({ title, subtitle, icon, children }: { title: string; subtitle: string; icon?: ReactNode; children: ReactNode }) {
  return (
    <main className="cv-fade-in flex min-h-screen items-center justify-center bg-gradient-to-b from-brand-50/70 to-white px-6 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-[0_6px_16px_-6px_rgba(13,148,136,0.6)]">
            <Activity className="h-5 w-5 text-white" strokeWidth={2.4} />
          </span>
          <span className="font-display text-[21px] font-extrabold tracking-tight text-navy-900">
            Cure<span className="text-brand-600">Vista</span>
          </span>
        </div>

        <div className="cv-card p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            {icon}
          </div>

          <h1 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-navy-900">{title}</h1>
          <p className="mt-2 text-sm text-slate-500">{subtitle}</p>

          <div className="mt-6">{children}</div>
        </div>
      </div>
    </main>
  );
}
