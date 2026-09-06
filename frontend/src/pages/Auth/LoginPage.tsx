// src/pages/Auth/LoginPage.tsx

import {
  type FormEvent,
  useState,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  ArrowRight,
} from "lucide-react";

import { login } from "../../api/authApi";

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleSubmit = async (
    event: FormEvent
  ) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      await login({
        email,
        password,
      });

      navigate("/dashboard");

    } catch (err: unknown) {
      console.error(err);

      const responseData =
        err && typeof err === "object" && "response" in err
          ? (err.response as { data?: { message?: string } } | undefined)?.data
          : undefined;

      setError(
        responseData?.message ||
        "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#EAF6F4] px-5">

      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">

        <div className="text-center">

          <h1 className="text-3xl font-bold text-[#0B2942]">
            Welcome back
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Login to your CureVista account
          </p>

        </div>


        {error && (
          <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}


        <form
          onSubmit={handleSubmit}
          className="mt-7 space-y-5"
        >

          {/* EMAIL */}

          <div>

            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Email
            </label>

            <div className="relative">

              <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 outline-none focus:border-teal-500"
              />

            </div>

          </div>


          {/* PASSWORD */}

          <div>

            <div className="mb-2 flex justify-between">

              <label
                htmlFor="password"
                className="text-sm font-semibold text-slate-700"
              >
                Password
              </label>

              <Link
                to="/forgot-password"
                className="text-sm font-semibold text-teal-600"
              >
                Forgot?
              </Link>

            </div>

            <div className="relative">

              <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <input
                id="password"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                required
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="Enter password"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-11 outline-none focus:border-teal-500"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>

            </div>

          </div>


          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B2942] py-3.5 font-semibold text-white hover:bg-[#0E3A45] disabled:opacity-60"
          >
            {loading
              ? "Logging in..."
              : "Login"}

            {!loading && (
              <ArrowRight className="h-4 w-4" />
            )}

          </button>

        </form>


        <p className="mt-7 text-center text-sm text-slate-500">

          Don't have an account?{" "}

          <Link
            to="/signup"
            className="font-semibold text-teal-600"
          >
            Sign Up
          </Link>

        </p>

      </div>

    </div>
  );
}