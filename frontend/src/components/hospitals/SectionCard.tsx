import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "../../utils/cn";
import { sectionCard } from "./styles";

interface SectionCardProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

export function SectionCard({ children, id, className }: SectionCardProps) {
  return (
    <section id={id} className={cn(sectionCard, className)}>
      {children}
    </section>
  );
}

interface SectionTitleProps {
  icon: LucideIcon;
  title: string;
  action?: ReactNode;
  className?: string;
}

export function SectionTitle({ icon: Icon, title, action, className }: SectionTitleProps) {
  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-3", className)}>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cv-chip text-cv-primary">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <h2 className="font-display text-xl font-bold text-cv-ink">{title}</h2>
      </div>
      {action}
    </div>
  );
}
