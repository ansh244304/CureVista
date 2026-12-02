import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Activity, CheckCircle2, LockKeyhole } from "lucide-react";
import { resetPassword } from "../../api/authApi";
import axios from "axios";

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault(); setError("");
    if (!token) { setError("This reset link is missing its verification token."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (password !== confirmPassword) { setError("Passwords do not match."); return; }
    try { await resetPassword({ newPassword: password, token }); setDone(true); } catch (requestError: unknown) { console.error("PASSWORD RESET ERROR:", requestError); setError(axios.isAxiosError(requestError) ? requestError.response?.data?.message ?? "This reset link is invalid or expired." : "This reset link is invalid or expired."); }
  }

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
          {done ? (
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h1 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-navy-900">Password updated</h1>
              <p className="mt-2 text-sm text-slate-500">Your password has been changed. You can now sign in securely.</p>
              <Link className="cv-btn mt-8 w-full" to="/login">Continue to login</Link>
            </div>
          ) : (
            <>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                <LockKeyhole className="h-6 w-6" />
              </div>
              <h1 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-navy-900">Choose a new password</h1>
              <p className="mt-2 text-sm text-slate-500">Use the secure link from your CureVista email.</p>
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <PasswordInput label="New password" value={password} onChange={setPassword} />
                <PasswordInput label="Confirm password" value={confirmPassword} onChange={setConfirmPassword} />
                {error && <p className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">{error}</p>}
                <button className="cv-btn w-full py-3.5" type="submit">
                  <LockKeyhole className="h-4 w-4" /> Update password
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

function PasswordInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="cv-label">{label}</span>
      <input required minLength={6} type="password" value={value} onChange={(event) => onChange(event.target.value)} className="cv-input" />
    </label>
  );
}
