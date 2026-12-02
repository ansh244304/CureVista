// src/pages/Hospitals/HospitalListPage.tsx

import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Building2, ArrowRight } from "lucide-react";

import useHospitals from "../../hooks/useHospitals";

import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

import { PageHeader } from "../../components/ui/SectionHeading";
import { Chip } from "../../components/ui/Badge";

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
    <div className="cv-fade-in">
      <PageHeader
        eyebrow="CureVista"
        title="Find Hospitals"
        subtitle="Discover hospitals and explore their healthcare services."
      />

      <div className="cv-container py-10 sm:py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hospitals.map((hospital) => (
            <Link
              key={hospital.id}
              to={`/hospitals/${hospital.id}`}
              className="group cv-card-hover flex flex-col overflow-hidden"
            >
              {/* Image or branded placeholder */}
              {hospital.imageUrl ? (
                <img
                  src={hospital.imageUrl}
                  alt={hospital.name}
                  className="h-44 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-44 w-full items-center justify-center bg-gradient-to-br from-navy-50 via-white to-brand-50">
                  <Building2 className="h-10 w-10 text-navy-300" />
                </div>
              )}

              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-base font-bold text-slate-900 transition group-hover:text-brand-700">
                  {hospital.name}
                </h2>

                <div className="mt-3">
                  <Chip>
                    <MapPin className="h-3.5 w-3.5" />
                    {hospital.city}
                  </Chip>
                </div>

                <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
                  {hospital.address}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
                  {hospital.phone && (
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-4 w-4 shrink-0 text-brand-600" />
                      {hospital.phone}
                    </span>
                  )}

                  {hospital.email && (
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <Mail className="h-4 w-4 shrink-0 text-brand-600" />
                      <span className="truncate">{hospital.email}</span>
                    </span>
                  )}
                </div>

                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-600">
                  View hospital
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
