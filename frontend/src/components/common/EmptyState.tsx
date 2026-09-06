import {
  Hospital,
  Search,
  Plus,
} from "lucide-react";

interface EmptyStateProps {
  title?: string;
  message?: string;
  showAddButton?: boolean;
  onAdd?: () => void;
}

export default function EmptyState({
  title = "No Hospitals Found",
  message = "There are no hospitals available right now.",
  showAddButton = false,
  onAdd,
}: EmptyStateProps) {
  return (
    <div className="flex min-h-[500px] items-center justify-center px-4">
      <div className="w-full max-w-md text-center">

        {/* Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-teal-50">
          <Hospital
            className="h-10 w-10 text-teal-600"
            strokeWidth={1.7}
          />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          {title}
        </h2>

        {/* Message */}
        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">
          {message}
        </p>

        {/* Search suggestion */}
        <div className="mx-auto mt-6 flex max-w-sm items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />

          <span className="text-sm text-slate-500">
            Try searching another hospital or city
          </span>
        </div>

        {/* Add button */}
        {showAddButton && (
          <button
            type="button"
            onClick={onAdd}
            className="
              mt-6
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-teal-600
              px-6
              py-3
              text-sm
              font-semibold
              text-white
              shadow-lg
              shadow-teal-600/20
              transition
              hover:bg-teal-700
              hover:shadow-xl
              active:scale-95
            "
          >
            <Plus className="h-5 w-5" />

            Add Hospital
          </button>
        )}

      </div>
    </div>
  );
}