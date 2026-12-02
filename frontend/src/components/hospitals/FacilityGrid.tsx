import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Ambulance,
  BedDouble,
  CircleCheck,
  FlaskConical,
  HeartPulse,
  Pill as PillIcon,
  ShieldCheck,
  Siren,
  Stethoscope,
} from "lucide-react";

import { cn } from "../../utils/cn";

const defaultFacilities = [
  "24x7 Emergency",
  "ICU",
  "Diagnostics & Lab",
  "Pharmacy",
  "Ambulance",
  "Insurance & cashless",
];

function iconForFacility(name: string): LucideIcon {
  const value = name.toLowerCase();

  if (value.includes("emergency") || value.includes("24x7")) return Siren;
  if (value.includes("icu") || value.includes("critical")) return Activity;
  if (value.includes("diagnos") || value.includes("lab") || value.includes("pathology"))
    return FlaskConical;
  if (value.includes("pharmac") || value.includes("medicine")) return PillIcon;
  if (value.includes("ambulance")) return Ambulance;
  if (value.includes("insurance") || value.includes("cashless")) return ShieldCheck;
  if (value.includes("bed")) return BedDouble;
  if (value.includes("cardiac") || value.includes("heart")) return HeartPulse;
  if (value.includes("doctor") || value.includes("specialist")) return Stethoscope;

  return CircleCheck;
}

interface FacilityGridProps {
  facilities?: string[] | null;
}

export default function FacilityGrid({ facilities }: FacilityGridProps) {
  const hasData = Boolean(facilities && facilities.length > 0);
  const items = hasData ? facilities! : defaultFacilities;

  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      {items.map((facility) => {
        const Icon = iconForFacility(facility);

        return (
          <div
            key={facility}
            className={cn(
              "flex items-start gap-3 rounded-xl border border-cv-line p-4",
              hasData ? "bg-white" : "bg-cv-page/60",
            )}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cv-chip text-cv-primary">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-cv-ink">{facility}</p>
              <p className="mt-0.5 text-xs text-cv-muted">
                {hasData ? "Available" : "Details coming soon"}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
