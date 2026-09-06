// src/pages/HomePage.tsx

import { Link } from "react-router-dom";
import {
  Hospital,
  Stethoscope,
  Scissors,
  ArrowRight,
  ShieldCheck,
  Search,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* HERO */}

      <section className="relative overflow-hidden bg-[#0B2942]">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl" />

        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">

          <div className="max-w-3xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-teal-200">
              <ShieldCheck className="h-4 w-4" />
              Trusted healthcare platform
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Find the right
              <span className="text-teal-400">
                {" "}hospital
              </span>
              {" "}for your care.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Discover hospitals, doctors and surgeries.
              Compare treatment costs and book appointments
              from one simple platform.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                to="/hospitals"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3.5 font-semibold text-white transition hover:bg-teal-400"
              >
                Find Hospitals
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                to="/surgeries"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 font-semibold text-white transition hover:bg-white/20"
              >
                Compare Surgeries
              </Link>

            </div>

          </div>

        </div>
      </section>


      {/* SEARCH */}

      <section className="-mt-8 relative z-10 px-6">

        <div className="mx-auto max-w-5xl rounded-2xl bg-white p-4 shadow-xl">

          <div className="flex flex-col gap-3 sm:flex-row">

            <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
              <Search className="h-5 w-5 text-slate-400" />

              <input
                type="text"
                placeholder="Search hospital, doctor or surgery..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <button
              type="button"
              className="rounded-xl bg-teal-600 px-7 py-3 font-semibold text-white transition hover:bg-teal-700"
            >
              Search
            </button>

          </div>

        </div>

      </section>


      {/* FEATURES */}

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

        <div className="mb-10 text-center">

          <p className="font-semibold text-teal-600">
            CUREVISTA
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            Healthcare made simpler
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-slate-500">
            Everything you need to make better healthcare decisions.
          </p>

        </div>


        <div className="grid gap-6 md:grid-cols-3">

          <FeatureCard
            icon={<Hospital />}
            title="Find Hospitals"
            description="Discover hospitals and explore their services, doctors and facilities."
            link="/hospitals"
          />

          <FeatureCard
            icon={<Stethoscope />}
            title="Find Doctors"
            description="Find doctors by specialization, experience and consultation fee."
            link="/doctors"
          />

          <FeatureCard
            icon={<Scissors />}
            title="Compare Surgeries"
            description="Compare surgery costs across different hospitals."
            link="/surgeries"
          />

        </div>

      </section>

    </div>
  );
}


function FeatureCard({
  icon,
  title,
  description,
  link,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
}) {
  return (
    <Link
      to={link}
      className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
        {icon}
      </div>

      <h3 className="mt-5 text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {description}
      </p>

      <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-teal-600">
        Explore
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </div>

    </Link>
  );
}