// src/pages/Hospitals/HospitalDetailsPage.tsx

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  MapPin,
  Phone,
  Mail,
  Globe,
  ArrowLeft,
  Calendar,
} from "lucide-react";

import {
  getHospital,
  type Hospital,
} from "../../api/hospitalApi";

import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";

export default function HospitalDetailsPage() {
  const { id } = useParams();

  const [hospital, setHospital] =
    useState<Hospital | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    const loadHospital = async () => {
      if (!id) {
        setError("Hospital ID is missing.");
        setLoading(false);
        return;
      }

      try {
        const data = await getHospital(id);

        setHospital(data.hospital);
      } catch (err) {
        console.error(err);
        setError("Unable to load hospital.");
      } finally {
        setLoading(false);
      }
    };

    loadHospital();
  }, [id]);

  if (loading) {
    return <LoadingState count={1} />;
  }

  if (error || !hospital) {
    return (
      <ErrorState
        title="Hospital Not Found"
        message={error || "Hospital does not exist."}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <div className="mx-auto max-w-7xl px-6 py-10">

        <Link
          to="/hospitals"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Hospitals
        </Link>


        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

          <img
            src={
              hospital.imageUrl ||
              "https://placehold.co/1200x500?text=Hospital"
            }
            alt={hospital.name}
            className="h-[350px] w-full object-cover"
          />


          <div className="p-7">

            <h1 className="text-4xl font-bold text-slate-900">
              {hospital.name}
            </h1>

            {hospital.description && (
              <p className="mt-4 max-w-3xl leading-7 text-slate-500">
                {hospital.description}
              </p>
            )}


            <div className="mt-7 grid gap-4 sm:grid-cols-2">

              <Info
                icon={<MapPin />}
                text={`${hospital.address}, ${hospital.city}`}
              />

              {hospital.phone && (
                <Info
                  icon={<Phone />}
                  text={hospital.phone}
                />
              )}

              {hospital.email && (
                <Info
                  icon={<Mail />}
                  text={hospital.email}
                />
              )}

              {hospital.website && (
                <Info
                  icon={<Globe />}
                  text={hospital.website}
                />
              )}

            </div>


            <Link
              to={`/appointments?hospitalId=${hospital.id}`}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 font-semibold text-white transition hover:bg-teal-700"
            >
              <Calendar className="h-5 w-5" />
              Book Appointment
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}


function Info({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">

      <div className="text-teal-600">
        {icon}
      </div>

      <span className="text-sm text-slate-600">
        {text}
      </span>

    </div>
  );
}