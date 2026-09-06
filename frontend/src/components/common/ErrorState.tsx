import {
  AlertTriangle,
  RefreshCw,
} from "lucide-react";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load the hospitals. Please try again.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex min-h-[500px] items-center justify-center px-4">
      <div className="w-full max-w-md text-center">

        {/* Error Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-red-50">
          <AlertTriangle
            className="h-10 w-10 text-red-500"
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

        {/* Retry */}
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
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
            <RefreshCw className="h-4 w-4" />

            Try Again
          </button>
        )}

      </div>
    </div>
  );
}