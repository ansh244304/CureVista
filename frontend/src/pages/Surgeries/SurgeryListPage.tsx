import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bone,
  Check,
  Eye,
  HeartPulse,
  Search,
  Scissors,
  Stethoscope,
  Syringe,
  Video,
} from "lucide-react";

import useSurgeries from "../../hooks/useSurgeries";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";
import { formatCurrency } from "../../utils/formatCurrency";
import type { Surgery } from "../../types/surgery";

const categoryIcon = (category: string) => {
  const value = category.toLowerCase();
  if (value.includes("card")) return HeartPulse;
  if (value.includes("orth")) return Bone;
  if (value.includes("ophthalm") || value.includes("eye")) return Eye;
  if (value.includes("uro")) return Syringe;
  if (value.includes("general")) return Scissors;
  return Stethoscope;
};

const categoryClass = (category: string) => {
  const value = category.toLowerCase();
  if (value.includes("card")) return "bg-red-50 text-red-600";
  if (value.includes("orth")) return "bg-cyan-50 text-cyan-700";
  if (value.includes("ophthalm") || value.includes("eye")) return "bg-violet-50 text-violet-700";
  if (value.includes("uro")) return "bg-amber-50 text-amber-700";
  return "bg-brand-50 text-brand-700";
};

export default function SurgeryListPage() {
  const { surgeries, loading, error, reload } = useSurgeries();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All surgeries");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(surgeries.map((item) => item.category).filter(Boolean)));
    return ["All surgeries", ...unique];
  }, [surgeries]);

  const filteredSurgeries = useMemo(() => {
    const term = search.trim().toLowerCase();
    return surgeries.filter((item) => {
      const matchesCategory = category === "All surgeries" || item.category === category;
      const matchesSearch =
        !term ||
        item.name.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        item.description?.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [surgeries, search, category]);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState title="Unable to load surgeries" message={error} onRetry={reload} />;
  if (surgeries.length === 0) {
    return <EmptyState title="No surgeries found" message="No surgery information is available right now." />;
  }

  return (
    <div className="cv-fade-in min-h-screen bg-slate-50">
      <section className="bg-navy-900 text-white">
        <div className="cv-container grid gap-10 py-12 lg:grid-cols-[1fr_320px] lg:items-end lg:py-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Surgeries &amp; treatments</p>
            <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
              Plan your surgery with clear, comparable prices.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
              Explore treatments and compare hospital costs side by side, then book with confidence.
            </p>

            <form
              className="mt-8 flex max-w-2xl gap-2"
              onSubmit={(event) => event.preventDefault()}
            >
              <label className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search a surgery, e.g. knee replacement"
                  className="h-12 w-full rounded-xl border-0 bg-white pl-11 pr-4 text-sm text-slate-900 outline-none ring-0 placeholder:text-slate-400"
                />
              </label>
              <button type="button" className="hidden h-12 rounded-xl bg-brand-500 px-6 text-sm font-bold text-navy-950 sm:block">
                Search
              </button>
            </form>
          </div>

          <aside className="hidden rounded-2xl border border-white/10 bg-navy-800/60 p-6 lg:block">
            <h2 className="text-sm font-bold">Why compare on CureVista</h2>
            <div className="mt-5 space-y-4">
              {[
                ["Verified partner hospitals", "Trusted care across India"],
                ["Transparent price ranges", "No surprises before you book"],
                ["Care minutes", "Book or video consult online"],
              ].map(([title, detail]) => (
                <div key={title} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-500/20 text-brand-300">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">{title}</p>
                    <p className="mt-0.5 text-xs text-slate-300">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <div className="cv-container pb-8">
          <div className="flex gap-2 overflow-x-auto rounded-t-2xl bg-white p-3 text-slate-700 shadow-sm">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-lg px-4 py-2.5 text-xs font-bold transition ${
                  category === item ? "bg-brand-600 text-white" : "hover:bg-slate-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="cv-container py-10">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-xl font-extrabold text-navy-900">
            {category === "All surgeries" ? "All surgeries" : category}
          </h2>
          <p className="text-xs text-slate-500">{filteredSurgeries.length} treatments</p>
        </div>

        {filteredSurgeries.length === 0 ? (
          <div className="cv-card p-12 text-center">
            <Search className="mx-auto h-8 w-8 text-slate-300" />
            <h3 className="mt-4 font-bold text-navy-900">No matching surgeries</h3>
            <p className="mt-1 text-sm text-slate-500">Try another search or category.</p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredSurgeries.map((surgery: Surgery) => {
              const Icon = categoryIcon(surgery.category);
              return (
                <Link
                  key={surgery.id}
                  to={`/surgeries/${surgery.id}/compare`}
                  className="group flex min-h-[280px] flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${categoryClass(surgery.category)}`}>
                      {surgery.category}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-navy-900">{surgery.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                    {surgery.description || `${surgery.category} surgical procedure`}
                  </p>
                  <div className="mt-auto pt-6">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Starting from</p>
                    <p className="mt-1 text-lg font-extrabold text-navy-900">
                      {typeof surgery.basePrice === "number" ? formatCurrency(surgery.basePrice) : "Contact for price"}
                    </p>
                    <span className="mt-4 flex items-center gap-1 text-sm font-bold text-brand-700">
                      Compare prices <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-lg font-extrabold text-navy-900">How it works</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              ["Choose a surgery", "Search or browse by specialty"],
              ["Compare hospital prices", "See costs side by side"],
              ["Book your appointment", "Watch for hospital availability"],
            ].map(([title, detail], index) => (
              <div key={title} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-bold text-navy-900">{title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl bg-navy-900 p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-extrabold">Can’t find your surgery?</h2>
            <p className="mt-1 text-sm text-slate-300">Talk to a care advisor or book a video consultation with a specialist.</p>
          </div>
          <Link to="/video-consult" className="cv-btn shrink-0 bg-brand-500 text-navy-950 hover:bg-brand-400">
            <Video className="h-4 w-4" />
            Book video consult
          </Link>
        </section>
      </div>
    </div>
  );
}
