import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "../../utils/cn";

interface PillProps {
  children: ReactNode;
  icon?: LucideIcon;
  muted?: boolean;
  className?: string;
}

export default function Pill({ children, icon: Icon, muted = false, className }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold",
        muted
          ? "border border-dashed border-cv-line bg-white text-cv-muted"
          : "bg-cv-chip text-cv-primary",
        className,
      )}
    >
      {Icon && <Icon className="h-3.5 w-3.5" aria-hidden />}
      {children}
    </span>
  );
}
