import { Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  Globe,
  Mail,
  MapPin,
  Navigation,
  Phone,
  type LucideIcon,
} from "lucide-react";

import type { Hospital } from "../../types/hospital";

import { getDirectionsUrl } from "./map";
import { outlineButton, primaryButton, sectionCard } from "./styles";

interface ContactRowProps {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}

function ContactRow({ icon: Icon, label, children }: ContactRowProps) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cv-chip text-cv-primary">
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-cv-muted">{label}</p>
        <div className="mt-0.5 text-sm font-medium text-cv-ink">{children}</div>
      </div>
    </div>
  );
}

function linkClass() {
  return "break-words transition hover:text-cv-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cv-primary";
}

interface ContactCardProps {
  hospital: Hospital;
  bookingHref?: string;
}

export default function ContactCard({ hospital, bookingHref }: ContactCardProps) {
  const directionsUrl = getDirectionsUrl(hospital);
  const fullAddress = [hospital.address, hospital.city].filter(Boolean).join(", ");

  return (
    <section className={sectionCard}>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cv-chip text-cv-primary">
          <MapPin className="h-5 w-5" aria-hidden />
        </span>
        <h2 className="font-display text-xl font-bold text-cv-ink">Contact &amp; location</h2>
      </div>

      <div className="mt-5 space-y-4">
        <ContactRow icon={MapPin} label="Address">
          {fullAddress ? (
            <p className="leading-6">{fullAddress}</p>
          ) : (
            <p className="italic text-cv-muted/70">Address not provided</p>
          )}
        </ContactRow>

        <ContactRow icon={Phone} label="Phone">
          {hospital.phone ? (
            <a href={`tel:${hospital.phone}`} className={linkClass()}>
              {hospital.phone}
            </a>
          ) : (
            <p className="italic text-cv-muted/70">Not provided</p>
          )}
        </ContactRow>

        <ContactRow icon={Mail} label="Email">
          {hospital.email ? (
            <a href={`mailto:${hospital.email}`} className={linkClass()}>
              {hospital.email}
            </a>
          ) : (
            <p className="italic text-cv-muted/70">Not provided</p>
          )}
        </ContactRow>

        <ContactRow icon={Globe} label="Website">
          {hospital.website ? (
            <a
              href={hospital.website}
              target="_blank"
              rel="noreferrer noopener"
              className={linkClass()}
            >
              {hospital.website}
            </a>
          ) : (
            <p className="italic text-cv-muted/70">Not provided</p>
          )}
        </ContactRow>

        <ContactRow icon={Clock} label="OPD hours">
          {hospital.opdHours ? (
            <p>{hospital.opdHours}</p>
          ) : (
            <p className="italic text-cv-muted/70">Timings not listed</p>
          )}
        </ContactRow>
      </div>

      <div className="mt-6 space-y-3">
        {bookingHref && (
          <Link to={bookingHref} className={`${primaryButton} w-full`}>
            <Calendar className="h-5 w-5" aria-hidden />
            Book appointment
          </Link>
        )}

        {directionsUrl ? (
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer noopener"
            className={`${outlineButton} w-full`}
          >
            <Navigation className="h-5 w-5" aria-hidden />
            Get directions
          </a>
        ) : (
          <button
            type="button"
            disabled
            className={`${outlineButton} w-full cursor-not-allowed opacity-60`}
          >
            <Navigation className="h-5 w-5" aria-hidden />
            Directions unavailable
          </button>
        )}
      </div>
    </section>
  );
}
