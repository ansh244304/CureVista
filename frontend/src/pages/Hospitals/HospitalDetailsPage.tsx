// src/pages/Hospitals/HospitalDetailsPage.tsx

import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  Activity,
  ArrowRight,
  BedDouble,
  Building2,
  ChevronRight,
  Layers,
  Star,
  Stethoscope,
} from "lucide-react";

import { getHospital } from "../../api/hospitalApi";
import type { Hospital, HospitalDoctor } from "../../types/hospital";

import ErrorState from "../../components/common/ErrorState";

import HeroCard from "../../components/hospitals/HeroCard";
import type { HospitalStat } from "../../components/hospitals/StatsRow";
import DoctorCard from "../../components/hospitals/DoctorCard";
import ContactCard from "../../components/hospitals/ContactCard";
import FacilityGrid from "../../components/hospitals/FacilityGrid";
import MapEmbed from "../../components/hospitals/MapEmbed";
import HospitalDetailsSkeleton from "../../components/hospitals/HospitalDetailsSkeleton";
import { SectionCard, SectionTitle } from "../../components/hospitals/SectionCard";
import { pageContainer } from "../../components/hospitals/styles";

function uniqueSpecialities(hospital: Hospital, doctors: HospitalDoctor[]) {
  const values = [
    ...(hospital.specialities ?? []),
    ...doctors.map((doctor) => doctor.specialization),
  ];

  return Array.from(
    new Set(
      values
        .map((value) => value?.trim())
        .filter((value): value is string => Boolean(value)),
    ),
  );
}

export default function HospitalDetailsPage() {
  const { id } = useParams();

  const [hospital, setHospital] = useState<Hospital | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadHospital = useCallback(async () => {
    if (!id) {
      setError("Hospital ID is missing.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await getHospital(id);
      setHospital(data.hospital);
    } catch (requestError) {
      console.error(requestError);
      setHospital(null);
      setError(
        "We couldn't reach the hospital details right now. Please check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadHospital();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadHospital]);

  if (loading) return <HospitalDetailsSkeleton />;

  if (error || !hospital) {
    return (
      <div className="min-h-screen bg-cv-page">
        <ErrorState
          title="We couldn't load this hospital"
          message={error || "This hospital may have moved or is no longer available."}
          onRetry={loadHospital}
        />
      </div>
    );
  }

  const doctors = hospital.doctors ?? [];
  const specialities = uniqueSpecialities(hospital, doctors);
  const departmentCount = hospital.departments ?? (specialities.length || null);
  const hasFacilities = Boolean(hospital.facilities && hospital.facilities.length > 0);
  const hasBeds = typeof hospital.beds === "number" && hospital.beds > 0;
  const hasRating = typeof hospital.rating === "number" && hospital.rating > 0;

  const firstDoctor = doctors[0];
  const hospitalQuery = `hospitalId=${hospital.id}&hospitalName=${encodeURIComponent(hospital.name)}`;
  const bookingHref = firstDoctor
    ? `/appointments/${firstDoctor.id}?${hospitalQuery}`
    : undefined;

  const stats: HospitalStat[] = [
    {
      icon: BedDouble,
      label: "Beds",
      value: hasBeds ? String(hospital.beds) : "—",
      sub: hasBeds ? "Operational beds" : "Not listed",
    },
    {
      icon: Stethoscope,
      label: "Specialist doctors",
      value: doctors.length ? String(doctors.length) : "—",
      sub: doctors.length ? "On CureVista" : "Not listed",
    },
    {
      icon: Layers,
      label: "Departments",
      value: departmentCount ? String(departmentCount) : "—",
      sub: departmentCount ? "Specialities" : "Not listed",
    },
    {
      icon: Star,
      label: "Patient rating",
      value: hasRating ? Number(hospital.rating).toFixed(1) : "—",
      sub: hasRating
        ? hospital.reviewCount
          ? `${hospital.reviewCount} reviews`
          : "Patient rated"
        : "Not rated yet",
    },
  ];

  return (
    <div className="min-h-screen bg-cv-page font-display text-cv-ink">
      <div className={`${pageContainer} py-6 sm:py-8`}>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
          <Link
            to="/hospitals"
            className="font-semibold text-cv-primary transition hover:text-cv-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cv-primary"
          >
            Hospitals
          </Link>
          <ChevronRight className="h-4 w-4 text-cv-muted/60" aria-hidden />
          <span className="font-medium text-cv-muted">{hospital.city || "City not listed"}</span>
          <ChevronRight className="h-4 w-4 text-cv-muted/60" aria-hidden />
          <span aria-current="page" className="font-semibold text-cv-ink">
            {hospital.name}
          </span>
        </nav>

        <div className="mt-5">
          <HeroCard hospital={hospital} stats={stats} bookingHref={bookingHref} />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {hospital.description?.trim() && (
              <SectionCard>
                <SectionTitle icon={Building2} title="About the hospital" />
                <p className="mt-4 whitespace-pre-line text-[15px] leading-7 text-cv-muted">
                  {hospital.description}
                </p>
              </SectionCard>
            )}

            {specialities.length > 0 && (
              <SectionCard>
                <SectionTitle icon={Layers} title="Specialities" />
                <div className="mt-5 flex flex-wrap gap-2">
                  {specialities.map((speciality) => (
                    <span
                      key={speciality}
                      className="rounded-full bg-cv-chip px-3.5 py-1.5 text-sm font-semibold text-cv-primary"
                    >
                      {speciality}
                    </span>
                  ))}
                </div>
              </SectionCard>
            )}

            {doctors.length > 0 && (
              <SectionCard id="top-doctors">
                <SectionTitle
                  icon={Stethoscope}
                  title="Top doctors"
                  action={
                    <Link
                      to="/doctors"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-cv-primary transition hover:text-cv-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cv-primary"
                    >
                      View all doctors
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  }
                />

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {doctors.map((doctor) => (
                    <DoctorCard
                      key={doctor.id}
                      doctor={doctor}
                      bookingHref={`/appointments/${doctor.id}?${hospitalQuery}`}
                    />
                  ))}
                </div>
              </SectionCard>
            )}

            <SectionCard>
              <SectionTitle icon={Activity} title={"Facilities & services"} />
              {!hasFacilities && (
                <p className="mt-2 text-sm text-cv-muted">
                  We're confirming this hospital's services. Standard facilities are shown below.
                </p>
              )}
              <FacilityGrid facilities={hospital.facilities} />
            </SectionCard>
          </div>

          <div className="space-y-5">
            <ContactCard hospital={hospital} bookingHref={bookingHref} />
            <MapEmbed hospital={hospital} />
          </div>
        </div>
      </div>
    </div>
  );
}
