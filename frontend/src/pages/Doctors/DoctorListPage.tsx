// src/pages/Doctors/DoctorListPage.tsx

import { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  Star,
  Building2,
  MapPin,
  BriefcaseMedical,
  IndianRupee,
  X,
  BadgeCheck,
} from "lucide-react";

import useDoctors from "../../hooks/useDoctors";

import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

import { PageHeader } from "../../components/ui/SectionHeading";
import { LinkButton } from "../../components/ui/Button";
import { Field, Input, Select } from "../../components/ui/Input";
import { formatCurrency } from "../../utils/formatCurrency";

type SortOption = "hospital" | "rating" | "experience" | "fee";

export default function DoctorListPage() {
  const {
    doctors,
    loading,
    error,
    reload,
  } = useDoctors();

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState<SortOption>("rating");

  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const [showFilters, setShowFilters] = useState(false);

  const filteredDoctors = useMemo(() => {
    const query = search.toLowerCase().trim();

    const result = doctors.filter((doctor) => {
      const doctorName =
        doctor.user?.name?.toLowerCase() || "";

      const specialization =
        doctor.specialization?.toLowerCase() || "";

      const hospitalName =
        doctor.hospital?.name?.toLowerCase() || "";

      const city =
        doctor.hospital?.city?.toLowerCase() || "";

      return (
        doctorName.includes(query) ||
        specialization.includes(query) ||
        hospitalName.includes(query) ||
        city.includes(query)
      );
    });

    result.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case "hospital":
          comparison = (
            a.hospital?.name || ""
          ).localeCompare(
            b.hospital?.name || ""
          );
          break;

        case "rating":
          comparison =
            (a.rating || 0) - (b.rating || 0);
          break;

        case "experience":
          comparison =
            (a.experienceYrs || 0) -
            (b.experienceYrs || 0);
          break;

        case "fee":
          comparison =
            (a.consultationFee || 0) -
            (b.consultationFee || 0);
          break;
      }

      return sortOrder === "asc"
        ? comparison
        : -comparison;
    });

    return result;
  }, [
    doctors,
    search,
    sortBy,
    sortOrder,
  ]);

  const clearFilters = () => {
    setSearch("");
    setSortBy("rating");
    setSortOrder("desc");
  };

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return (
      <ErrorState
        title="Unable to load doctors"
        message={error}
        onRetry={reload}
      />
    );
  }

  if (doctors.length === 0) {
    return (
      <EmptyState
        title="No Doctors Found"
        message="No doctors are available right now."
      />
    );
  }

  return (
    <div className="cv-fade-in">
      <PageHeader
        eyebrow="CureVista"
        title="Find Doctors"
        subtitle="Find experienced doctors and healthcare specialists at trusted hospitals."
      />

      <div className="cv-container py-10 sm:py-14">

        {/* SEARCH + FILTER */}
        <div className="cv-card p-4 sm:p-5">

          <div className="flex flex-col gap-3 md:flex-row">

            {/* SEARCH */}
            <div className="relative flex-1">

              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <Input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search doctor, specialization, hospital..."
                className="pl-12 pr-10"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}

            </div>

            {/* FILTER BUTTON */}
            <button
              type="button"
              onClick={() =>
                setShowFilters(!showFilters)
              }
              className="cv-btn-outline"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

          </div>

          {/* FILTER PANEL */}
          {showFilters && (
            <div className="mt-4 border-t border-slate-100 pt-4">

              <div className="grid gap-4 md:grid-cols-2">

                <Field label="Sort doctors by">
                  <Select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(
                        e.target.value as SortOption
                      )
                    }
                  >
                    <option value="rating">
                      Rating
                    </option>

                    <option value="experience">
                      Experience
                    </option>

                    <option value="fee">
                      Consultation Fee
                    </option>

                    <option value="hospital">
                      Hospital Name
                    </option>
                  </Select>
                </Field>

                <Field label="Order">
                  <Select
                    value={sortOrder}
                    onChange={(e) =>
                      setSortOrder(
                        e.target.value as
                          | "asc"
                          | "desc"
                      )
                    }
                  >
                    <option value="desc">
                      Highest → Lowest
                    </option>

                    <option value="asc">
                      Lowest → Highest
                    </option>
                  </Select>
                </Field>

              </div>

              {/* CLEAR */}
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
              >
                Clear filters
              </button>

            </div>
          )}

        </div>

        {/* RESULT COUNT */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2">

          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-bold text-slate-800">
              {filteredDoctors.length}
            </span>{" "}
            doctors
          </p>

          {search && (
            <p className="text-sm text-slate-500">
              Search results for{" "}
              <span className="font-bold text-slate-800">
                &ldquo;{search}&rdquo;
              </span>
            </p>
          )}

        </div>

        {/* NO SEARCH RESULTS */}
        {filteredDoctors.length === 0 ? (
          <div className="cv-card mt-6 p-10 text-center sm:p-12">

            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
              <Search className="h-6 w-6" />
            </span>

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              No doctors found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Try searching with a different doctor name,
              specialization or hospital.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 cv-btn"
            >
              Clear Search
            </button>

          </div>
        ) : (

          /* DOCTOR GRID */
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {filteredDoctors.map((doctor) => (

              <div
                key={doctor.id}
                className="group cv-card-hover flex flex-col p-6"
              >

                {/* DOCTOR HEADER */}
                <div className="flex items-start gap-4">

                  {doctor.user?.image ? (
                    <img
                      src={doctor.user.image}
                      alt={doctor.user.name}
                      className="h-16 w-16 shrink-0 rounded-2xl object-cover ring-2 ring-brand-100"
                    />
                  ) : (
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-xl font-bold text-white">
                      {doctor.user?.name?.charAt(0) || "D"}
                    </span>
                  )}

                  <div className="min-w-0 flex-1">

                    <div className="flex items-center gap-1.5">
                      <h2 className="truncate font-bold text-slate-900">
                        Dr. {doctor.user?.name || "Doctor"}
                      </h2>
                      <BadgeCheck className="h-4 w-4 shrink-0 text-brand-500" />
                    </div>

                    <p className="mt-1 truncate text-sm font-medium text-brand-700">
                      {doctor.specialization}
                    </p>

                    <p className="mt-1.5 flex items-center gap-1 truncate text-xs text-slate-500">
                      <Building2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="truncate">
                        {doctor.hospital?.name || "Partner hospital"}
                      </span>
                      {doctor.hospital?.city && (
                        <span className="inline-flex shrink-0 items-center gap-0.5 text-slate-400">
                          · <MapPin className="h-3 w-3" />
                          {doctor.hospital.city}
                        </span>
                      )}
                    </p>

                  </div>

                </div>

                {/* STAT TILES */}
                <div className="mt-5 grid grid-cols-3 divide-x divide-slate-100 rounded-xl bg-slate-50 py-3 text-center ring-1 ring-slate-100">

                  <div className="px-1">
                    <div className="flex items-center justify-center gap-1 text-slate-400">
                      <BriefcaseMedical className="h-3.5 w-3.5" />
                      <span className="text-[11px]">Experience</span>
                    </div>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      {doctor.experienceYrs} yrs
                    </p>
                  </div>

                  <div className="px-1">
                    <div className="flex items-center justify-center gap-1 text-slate-400">
                      <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
                      <span className="text-[11px]">Rating</span>
                    </div>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      {doctor.rating ? doctor.rating.toFixed(1) : "New"}
                    </p>
                  </div>

                  <div className="px-1">
                    <div className="flex items-center justify-center gap-1 text-slate-400">
                      <IndianRupee className="h-3.5 w-3.5" />
                      <span className="text-[11px]">Fee</span>
                    </div>
                    <p className="mt-0.5 truncate text-sm font-bold text-slate-900">
                      {formatCurrency(doctor.consultationFee)}
                    </p>
                  </div>

                </div>

                {/* ACTIONS */}
                <div className="mt-auto space-y-3 pt-5">

                  <LinkButton
                    to={`/doctors/${doctor.id}`}
                    variant="primary"
                    className="w-full"
                  >
                    View profile
                  </LinkButton>

                  <LinkButton
                    to={`/appointments/${doctor.id}`}
                    variant="outline"
                    className="w-full"
                  >
                    Book appointment
                  </LinkButton>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </div>
  );
}
