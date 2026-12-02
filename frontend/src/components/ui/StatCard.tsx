import type { LucideIcon } from "lucide-react";
import { cn } from "../../utils/cn";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  accent?: "brand" | "navy" | "amber" | "red" | "sky";
  sub?: string;
  className?: string;
}

const accents: Record<string, { bg: string; fg: string }> = {
  brand: { bg: "bg-brand-50", fg: "text-brand-600" },
  navy: { bg: "bg-navy-50", fg: "text-navy-700" },
  amber: { bg: "bg-amber-50", fg: "text-amber-600" },
  red: { bg: "bg-red-50", fg: "text-red-600" },
  sky: { bg: "bg-sky-50", fg: "text-sky-600" },
};

export function StatCard({ icon: Icon, label, value, accent = "brand", sub, className }: StatCardProps) {
  const style = accents[accent] ?? accents.brand;
  return (
    <div className={cn("cv-card flex items-start gap-4 p-5", className)}>
      <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", style.bg, style.fg)}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-slate-500">{label}</p>
        <p className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
        {sub && <p className="mt-0.5 text-xs text-slate-400">{sub}</p>}
      </div>
    </div>
  );
}
