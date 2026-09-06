// src/pages/Auth/SignupPage.tsx

import { useState } from "react";
import type { FormEvent } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { User, Mail, Lock } from "lucide-react";

import { signup } from "../../api/authApi";

export default function SignupPage() {
  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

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

      await signup({
        name,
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
        "Unable to create account."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#EAF6F4] px-5">

      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">

        <h1 className="text-center text-3xl font-bold text-[#0B2942]">
          Create Account
        </h1>

        <p className="mt-2 text-center text-sm text-slate-500">
          Join CureVista today
        </p>


        {error && (
          <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}


        <form
          onSubmit={handleSubmit}
          className="mt-7 space-y-5"
        >

          <Input
            icon={<User />}
            label="Name"
            type="text"
            value={name}
            onChange={setName}
            placeholder="Your name"
          />

          <Input
            icon={<Mail />}
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
          />

          <Input
            icon={<Lock />}
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="Create password"
          />


          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-teal-600 py-3.5 font-semibold text-white hover:bg-teal-700 disabled:opacity-60"
          >
            {loading
              ? "Creating account..."
              : "Create Account"}
          </button>

        </form>


        <p className="mt-7 text-center text-sm text-slate-500">

          Already have an account?{" "}

          <Link
            to="/login"
            className="font-semibold text-teal-600"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}


function Input({
  icon,
  label,
  type,
  value,
  onChange,
  placeholder,
}: {
  icon: React.ReactNode;
  label: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <div className="relative">

        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          {icon}
        </div>

        <input
          type={type}
          required
          value={value}
          onChange={(e) =>
            onChange(e.target.value)
          }
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 outline-none focus:border-teal-500"
        />

      </div>

    </div>
  );
}