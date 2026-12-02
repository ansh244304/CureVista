// src/pages/Surgeries/SurgeryListPage.tsx

import { Link } from "react-router-dom";
import { ArrowRight, Scissors } from "lucide-react";

import useSurgeries from "../../hooks/useSurgeries";

import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

import { PageHeader } from "../../components/ui/SectionHeading";
import { Chip } from "../../components/ui/Badge";
import { formatCurrency } from "../../utils/formatCurrency";

export default function SurgeryListPage() {
  const { surgeries, loading, error, reload } = useSurgeries();

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return (
      <ErrorState
        title="Unable to load surgeries"
        message={error}
        onRetry={reload}
      />
    );
  }

  if (surgeries.length === 0) {
    return (
      <EmptyState
        title="No Surgeries Found"
        message="No surgery information is available right now."
      />
    );
  }

  return (
    <div className="cv-fade-in">
      <PageHeader
        eyebrow="CureVista"
        title="Surgeries"
        subtitle="Explore treatments and compare hospital costs."
      />

      <div className="cv-container py-10 sm:py-14">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {surgeries.map((surgery) => {
            return (
              <Link
                key={surgery.id}
                to={`/surgeries/${surgery.id}/compare`}
                className="cv-card-hover group flex flex-col"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                  <Scissors className="h-6 w-6" />
                </div>

                <div className="mt-5">
                  <Chip>{surgery.category}</Chip>
                </div>

                <h2 className="mt-3 text-xl font-bold text-slate-900">
                  {surgery.name}
                </h2>

                {surgery.description && (
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                    {surgery.description}
                  </p>
                )}

                <div className="mt-auto pt-6">
                  {typeof surgery.basePrice === "number" && (
                    <p className="text-sm text-slate-500">
                      From{" "}
                      <span className="font-bold text-slate-900">
                        {formatCurrency(surgery.basePrice)}
                      </span>
                    </p>
                  )}

                  <span className="mt-4 flex items-center gap-2 text-sm font-semibold text-brand-700 transition group-hover:gap-3">
                    Compare prices
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
