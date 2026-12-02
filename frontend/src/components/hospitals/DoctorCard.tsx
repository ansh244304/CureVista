import { Link } from "react-router-dom";
import { BriefcaseMedical, Calendar, IndianRupee } from "lucide-react";

import type { HospitalDoctor } from "../../types/hospital";
import { formatCurrency } from "../../utils/formatCurrency";

import { outlineButton } from "./styles";

interface DoctorCardProps {
  doctor: HospitalDoctor;
  bookingHref: string;
}

export default function DoctorCard({ doctor, bookingHref }: DoctorCardProps) {
  const name = doctor.user?.name?.trim() || "Doctor";

  return (
    <article className="flex flex-col rounded-2xl border border-cv-line bg-white p-5 transition duration-200 hover:border-cv-primary/30">
      <div className="flex items-start gap-4">
        {doctor.user?.image ? (
          <img
            src={doctor.user.image}
            alt={name}
            className="h-14 w-14 shrink-0 rounded-2xl object-cover"
          />
        ) : (
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cv-chip font-display text-xl font-bold text-cv-primary">
            {name.charAt(0).toUpperCase()}
          </span>
        )}

        <div className="min-w-0">
          <h3 className="truncate font-display text-base font-bold text-cv-ink">
            Dr. {name}
          </h3>
          <p className="mt-0.5 truncate text-sm text-cv-muted">
            {doctor.specialization || "Speciality not listed"}
          </p>
        </div>
      </div>

      <dl className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <div className="flex items-center gap-1.5">
          <BriefcaseMedical className="h-4 w-4 text-cv-primary" aria-hidden />
          <dt className="sr-only">Experience</dt>
          <dd className="font-semibold text-cv-ink">{doctor.experienceYrs} yrs experience</dd>
        </div>

        {typeof doctor.consultationFee === "number" && (
          <div className="flex items-center gap-1.5">
            <IndianRupee className="h-4 w-4 text-cv-primary" aria-hidden />
            <dt className="sr-only">Consultation fee</dt>
            <dd className="font-semibold text-cv-ink">{formatCurrency(doctor.consultationFee)}</dd>
          </div>
        )}
      </dl>

      <Link
        to={bookingHref}
        className={`${outlineButton} mt-5 h-11 w-full px-4 text-sm`}
      >
        <Calendar className="h-4 w-4" aria-hidden />
        Book appointment
      </Link>
    </article>
  );
}
