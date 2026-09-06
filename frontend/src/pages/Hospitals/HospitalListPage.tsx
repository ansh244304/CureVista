// src/pages/Hospitals/HospitalListPage.tsx

import { Link } from "react-router-dom";
import { MapPin, Phone, ArrowRight } from "lucide-react";

import useHospitals from "../../hooks/useHospitals";

import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

export default function HospitalListPage() {
  const {
    hospitals,
    loading,
    error,
    reload,
  } = useHospitals();

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return (
      <ErrorState
        title="Unable to load hospitals"
        message={error}
        onRetry={reload}
      />
    );
  }

  if (hospitals.length === 0) {
    return (
      <EmptyState
        title="No Hospitals Found"
        message="No hospitals are available right now."
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">

      <div className="mx-auto max-w-7xl">

        <div className="mb-10">

          <p className="font-semibold text-teal-600">
            CUREVISTA
          </p>

          <h1 className="mt-2 text-4xl font-bold text-slate-900">
            Find Hospitals
          </h1>

          <p className="mt-3 text-slate-500">
            Discover hospitals and explore their healthcare services.
          </p>

        </div>


        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {hospitals.map((hospital) => (

            <div
              key={hospital.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >

              <img
                src={
                  hospital.imageUrl ||
                  "https://placehold.co/800x500?text=Hospital"
                }
                alt={hospital.name}
                className="h-52 w-full object-cover"
              />

              <div className="p-5">

                <h2 className="text-xl font-bold text-slate-900">
                  {hospital.name}
                </h2>

                <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                  <MapPin className="h-4 w-4 text-teal-600" />
                  {hospital.city}
                </div>

                <p className="mt-3 line-clamp-2 text-sm text-slate-500">
                  {hospital.address}
                </p>

                {hospital.phone && (
                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <Phone className="h-4 w-4 text-teal-600" />
                    {hospital.phone}
                  </div>
                )}

                <Link
                  to={`/hospitals/${hospital.id}`}
                  className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                >
                  View Hospital
                  <ArrowRight className="h-4 w-4" />
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}