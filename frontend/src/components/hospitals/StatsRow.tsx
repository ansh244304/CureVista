import type { LucideIcon } from "lucide-react";

import { cn } from "../../utils/cn";

export interface HospitalStat {
  icon: LucideIcon;
  label: string;
  value: string;
  sub?: string;
}

const cellLayout = [
  "py-5 pr-4 sm:py-6 sm:pr-0",
  "border-l border-cv-line py-5 pl-4 pr-4 sm:border-l sm:py-6 sm:pl-6 sm:pr-0",
  "border-t border-cv-line py-5 pr-4 sm:border-t-0 sm:border-l sm:py-6 sm:pl-6 sm:pr-0",
  "border-l border-t border-cv-line py-5 pl-4 pr-4 sm:border-t-0 sm:pl-6 sm:pr-0",
];

export default function StatsRow({ stats }: { stats: HospitalStat[] }) {
  return (
    <div className="mt-7 grid grid-cols-2 border-t border-cv-line sm:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <div key={stat.label} className={cn(cellLayout[index] ?? cellLayout[0])}>
            <div className="flex items-center gap-2 text-cv-muted">
              <Icon className="h-4 w-4 text-cv-primary" aria-hidden />
              <span className="text-xs font-semibold uppercase tracking-wide">{stat.label}</span>
            </div>
            <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-cv-ink">
              {stat.value}
            </p>
            {stat.sub && <p className="mt-0.5 text-xs text-cv-muted">{stat.sub}</p>}
          </div>
        );
      })}
    </div>
  );
}
