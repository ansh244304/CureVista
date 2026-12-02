import { Link } from "react-router-dom";
import { Building2, Calendar, MapPin, ShieldCheck, Video } from "lucide-react";

import type { Hospital } from "../../types/hospital";

import Pill from "./Pill";
import StatsRow from "./StatsRow";
import type { HospitalStat } from "./StatsRow";
import { outlineButton, primaryButton } from "./styles";

interface HeroCardProps {
  hospital: Hospital;
  stats: HospitalStat[];
  bookingHref?: string;
}

export default function HeroCard({ hospital, stats, bookingHref }: HeroCardProps) {
  const intro = hospital.description?.trim();

  return (
    <section className="overflow-hidden rounded-[20px] border border-cv-line bg-white">
      <div className="relative h-[260px] w-full overflow-hidden bg-cv-deep">
        {hospital.imageUrl ? (
          <img
            src={hospital.imageUrl}
            alt={hospital.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-cv-deep text-white/65">
            <Building2 className="h-14 w-14" strokeWidth={1.4} aria-hidden />
            <span className="text-xs font-semibold uppercase tracking-[0.22em]">
              Hospital photo coming soon
            </span>
          </div>
        )}
      </div>

      <div className="p-7 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-[32px] font-extrabold leading-[1.1] tracking-tight text-cv-ink sm:text-[40px]">
              {hospital.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Pill icon={MapPin}>{hospital.city || "City not listed"}</Pill>

              <Pill icon={ShieldCheck} muted={!hospital.accreditation}>
                {hospital.accreditation || "Accreditation not listed"}
              </Pill>

              <Pill icon={Building2} muted={!hospital.type}>
                {hospital.type || "Hospital type not listed"}
              </Pill>
            </div>

            {intro ? (
              <p className="mt-4 line-clamp-2 max-w-2xl text-[15px] leading-7 text-cv-muted">
                {intro}
              </p>
            ) : (
              <p className="mt-4 max-w-2xl text-[15px] italic leading-7 text-cv-muted/70">
                A short introduction for this hospital will be added soon.
              </p>
            )}
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:flex-row lg:w-auto lg:flex-col">
            {bookingHref && (
              <Link to={bookingHref} className={`${primaryButton} w-full sm:w-auto`}>
                <Calendar className="h-5 w-5" aria-hidden />
                Book appointment
              </Link>
            )}

            <Link to="/video-consult" className={`${outlineButton} w-full sm:w-auto`}>
              <Video className="h-5 w-5" aria-hidden />
              Video consult
            </Link>
          </div>
        </div>

        <StatsRow stats={stats} />
      </div>
    </section>
  );
}
