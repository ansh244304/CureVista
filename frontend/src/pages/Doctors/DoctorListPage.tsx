// src/pages/Doctors/DoctorListPage.tsx

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Stethoscope,
  Search,
  SlidersHorizontal,
  Star,
  MapPin,
  BriefcaseMedical,
  IndianRupee,
  X,
} from "lucide-react";

import useDoctors from "../../hooks/useDoctors";

import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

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
    <div className="min-h-screen bg-slate-50 px-6 py-12">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div>
          <h1 className="text-4xl font-bold text-slate-900">
            Find Doctors
          </h1>

          <p className="mt-3 text-slate-500">
            Find experienced doctors and healthcare
            specialists at trusted hospitals.
          </p>
        </div>

        {/* SEARCH + FILTER */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

          <div className="flex flex-col gap-3 md:flex-row">

            {/* SEARCH */}
            <div className="relative flex-1">

              <Search
                className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search doctor, specialization, hospital..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-10 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}

            </div>

            {/* FILTER BUTTON */}
            <button
              onClick={() =>
                setShowFilters(!showFilters)
              }
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <SlidersHorizontal className="h-4 w-4" />

              Filters

            </button>

          </div>

          {/* FILTER PANEL */}
          {showFilters && (
            <div className="mt-4 border-t border-slate-100 pt-4">

              <div className="grid gap-4 md:grid-cols-2">

                {/* SORT BY */}
                <div>

                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Sort doctors by
                  </label>

                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(
                        e.target.value as SortOption
                      )
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-500"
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
                  </select>

                </div>

                {/* ORDER */}
                <div>

                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Order
                  </label>

                  <select
                    value={sortOrder}
                    onChange={(e) =>
                      setSortOrder(
                        e.target.value as
                          | "asc"
                          | "desc"
                      )
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-500"
                  >
                    <option value="desc">
                      Highest → Lowest
                    </option>

                    <option value="asc">
                      Lowest → Highest
                    </option>
                  </select>

                </div>

              </div>

              {/* CLEAR */}
              <button
                onClick={clearFilters}
                className="mt-4 text-sm font-medium text-teal-600 hover:text-teal-700"
              >
                Clear filters
              </button>

            </div>
          )}

        </div>

        {/* RESULT COUNT */}
        <div className="mt-6 flex items-center justify-between">

          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-800">
              {filteredDoctors.length}
            </span>{" "}
            doctors
          </p>

          {search && (
            <p className="text-sm text-slate-500">
              Search results for{" "}
              <span className="font-semibold text-slate-800">
                "{search}"
              </span>
            </p>
          )}

        </div>

        {/* NO SEARCH RESULTS */}
        {filteredDoctors.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center">

            <Search className="mx-auto h-10 w-10 text-slate-300" />

            <h2 className="mt-4 text-xl font-bold text-slate-800">
              No doctors found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Try searching with a different doctor name,
              specialization or hospital.
            </p>

            <button
              onClick={clearFilters}
              className="mt-5 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Clear Search
            </button>

          </div>
        ) : (

          /* DOCTOR GRID */
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {filteredDoctors.map((doctor) => (

              <div
                key={doctor.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
              >

                {/* DOCTOR HEADER */}
                <div className="flex items-center gap-4">

                  {doctor.user?.image ? (
                    <img
                      src={doctor.user.image}
                      alt={doctor.user.name}
                      className="h-16 w-16 rounded-full object-cover ring-2 ring-teal-50"
                    />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                      <Stethoscope className="h-7 w-7" />
                    </div>
                  )}

                  <div className="min-w-0">

                    <h2 className="truncate font-bold text-slate-900">
                      Dr. {doctor.user?.name || "Doctor"}
                    </h2>

                    <p className="mt-1 text-sm font-medium text-teal-600">
                      {doctor.specialization}
                    </p>

                  </div>

                </div>

                {/* RATING */}
                <div className="mt-5 flex items-center gap-2">

                  <div className="flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1">

                    <Star
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />

                    <span className="text-sm font-bold text-amber-700">
                      {doctor.rating
                        ? doctor.rating.toFixed(1)
                        : "0.0"}
                    </span>

                  </div>

                  <span className="text-xs text-slate-400">
                    Doctor Rating
                  </span>

                </div>

                {/* HOSPITAL */}
                <div className="mt-5 rounded-xl bg-slate-50 p-3">

                  <div className="flex items-start gap-3">

                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />

                    <div>

                      <p className="text-xs text-slate-400">
                        Hospital
                      </p>

                      <p className="mt-0.5 font-semibold text-slate-800">
                        {doctor.hospital?.name ||
                          "Hospital not available"}
                      </p>

                      {doctor.hospital?.city && (
                        <p className="text-xs text-slate-500">
                          {doctor.hospital.city}
                        </p>
                      )}

                    </div>

                  </div>

                </div>

                {/* DETAILS */}
                <div className="mt-5 grid grid-cols-2 gap-3">

                  <div className="rounded-xl border border-slate-100 p-3">

                    <div className="flex items-center gap-2 text-slate-400">
                      <BriefcaseMedical className="h-4 w-4" />

                      <span className="text-xs">
                        Experience
                      </span>
                    </div>

                    <p className="mt-1 font-bold text-slate-800">
                      {doctor.experienceYrs} years
                    </p>

                  </div>

                  <div className="rounded-xl border border-slate-100 p-3">

                    <div className="flex items-center gap-2 text-slate-400">
                      <IndianRupee className="h-4 w-4" />

                      <span className="text-xs">
                        Consultation
                      </span>
                    </div>

                    <p className="mt-1 font-bold text-slate-800">
                      ₹{doctor.consultationFee}
                    </p>

                  </div>

                </div>

                {/* VIEW DOCTOR */}
                <Link
                  to={`/doctors/${doctor.id}`}
                  className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                >
                  View Doctor

                  <ArrowRight className="h-4 w-4" />
                </Link>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}