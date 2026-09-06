// src/pages/Surgeries/SurgeryListPage.tsx

import { Link } from "react-router-dom";
import {
  ArrowRight,
  Scissors,
} from "lucide-react";

import useSurgeries from "../../hooks/useSurgeries";

import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

export default function SurgeryListPage() {
  const {
    surgeries,
    loading,
    error,
    reload,
  } = useSurgeries();

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return (
      <ErrorState
        title="Unable to load surgeries"
        message={error}
        onRetry={reload}
      />
    );
  }

  if (surgeries.length === 0) {
    return (
      <EmptyState
        title="No Surgeries Found"
        message="No surgery information is available right now."
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>
            <p className="font-semibold text-teal-600">
              CUREVISTA
            </p>

            <h1 className="mt-2 text-4xl font-bold text-slate-900">
              Surgeries
            </h1>

            <p className="mt-3 text-slate-500">
              Explore treatments and compare hospital costs.
            </p>
          </div>

        </div>

        {/* SURGERY CARDS */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {surgeries.map((surgery) => (

            <div
              key={surgery.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >

              {/* ICON */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <Scissors className="h-6 w-6" />
              </div>

              {/* CATEGORY */}
              <p className="mt-5 text-sm font-medium text-teal-600">
                {surgery.category}
              </p>

              {/* NAME */}
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                {surgery.name}
              </h2>

              {/* DESCRIPTION */}
              {surgery.description && (
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                  {surgery.description}
                </p>
              )}

              {/* COMPARE BUTTON */}
              <Link
                to={`/surgeries/${surgery.id}/compare`}
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                Compare Hospitals

                <ArrowRight className="h-4 w-4" />
              </Link>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}