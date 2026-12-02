import { pageContainer } from "./styles";

function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-cv-line ${className}`} />;
}

export default function HospitalDetailsSkeleton() {
  return (
    <div className="min-h-screen bg-cv-page" aria-busy="true" aria-label="Loading hospital details">
      <div className={`${pageContainer} py-6 sm:py-8`}>
        <Bar className="h-4 w-64" />

        <div className="mt-5 overflow-hidden rounded-[20px] border border-cv-line bg-white">
          <div className="h-[260px] w-full animate-pulse bg-cv-line" />

          <div className="p-7 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1">
                <Bar className="h-10 w-3/4 sm:w-1/2" />
                <div className="mt-4 flex gap-2">
                  <Bar className="h-7 w-24 rounded-full" />
                  <Bar className="h-7 w-32 rounded-full" />
                  <Bar className="h-7 w-28 rounded-full" />
                </div>
                <Bar className="mt-4 h-4 w-full max-w-xl" />
                <Bar className="mt-2 h-4 w-2/3 max-w-md" />
              </div>

              <div className="flex gap-3">
                <Bar className="h-12 w-40 rounded-xl" />
                <Bar className="h-12 w-32 rounded-xl" />
              </div>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-y-6 border-t border-cv-line pt-6 sm:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="px-4 first:pl-0">
                  <Bar className="h-3 w-20" />
                  <Bar className="mt-3 h-7 w-16" />
                  <Bar className="mt-2 h-3 w-24" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {[0, 1, 2].map((index) => (
              <div key={index} className="rounded-[20px] border border-cv-line bg-white p-7 sm:p-8">
                <div className="flex items-center gap-3">
                  <Bar className="h-10 w-10 rounded-xl" />
                  <Bar className="h-6 w-40" />
                </div>
                <Bar className="mt-5 h-4 w-full" />
                <Bar className="mt-2 h-4 w-11/12" />
                <Bar className="mt-2 h-4 w-3/4" />
              </div>
            ))}
          </div>

          <div className="space-y-5">
            <div className="rounded-[20px] border border-cv-line bg-white p-7">
              <div className="flex items-center gap-3">
                <Bar className="h-10 w-10 rounded-xl" />
                <Bar className="h-6 w-40" />
              </div>
              <div className="mt-6 space-y-5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div key={index} className="flex gap-3">
                    <Bar className="h-9 w-9 rounded-lg" />
                    <div className="flex-1">
                      <Bar className="h-3 w-16" />
                      <Bar className="mt-2 h-4 w-3/4" />
                    </div>
                  </div>
                ))}
              </div>
              <Bar className="mt-6 h-12 w-full rounded-xl" />
              <Bar className="mt-3 h-12 w-full rounded-xl" />
            </div>

            <Bar className="h-60 w-full rounded-[20px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
