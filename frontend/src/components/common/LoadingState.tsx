import {
  Hospital,
} from "lucide-react";

interface LoadingStateProps {
  count?: number;
}

export default function LoadingState({
  count = 6,
}: LoadingStateProps) {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* ========================= */}
        {/* HEADER */}
        {/* ========================= */}

        <div className="mb-8">

          {/* Title */}
          <div className="h-9 w-48 animate-pulse rounded-lg bg-slate-200" />

          {/* Subtitle */}
          <div className="mt-3 h-4 w-72 animate-pulse rounded bg-slate-200" />

        </div>


        {/* ========================= */}
        {/* SEARCH SKELETON */}
        {/* ========================= */}

        <div className="mb-8">

          <div
            className="
              h-12
              w-full
              animate-pulse
              rounded-xl
              bg-white
              shadow-sm
              ring-1
              ring-slate-200
            "
          />

        </div>


        {/* ========================= */}
        {/* HOSPITAL CARDS */}
        {/* ========================= */}

        <div
          className="
            grid
            gap-6
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >

          {Array.from({ length: count }).map((_, index) => (

            <div
              key={index}
              className="
                overflow-hidden
                rounded-2xl
                bg-white
                shadow-sm
                ring-1
                ring-slate-200
              "
            >

              {/* ========================= */}
              {/* IMAGE */}
              {/* ========================= */}

              <div
                className="
                  relative
                  h-52
                  animate-pulse
                  bg-slate-200
                "
              >

                <div
                  className="
                    absolute
                    left-1/2
                    top-1/2
                    -translate-x-1/2
                    -translate-y-1/2
                    rounded-full
                    bg-white/70
                    p-4
                  "
                >
                  <Hospital
                    className="h-8 w-8 text-slate-300"
                    strokeWidth={1.5}
                  />
                </div>

              </div>


              {/* ========================= */}
              {/* CONTENT */}
              {/* ========================= */}

              <div className="p-5">

                {/* Hospital name */}

                <div
                  className="
                    h-6
                    w-3/4
                    animate-pulse
                    rounded
                    bg-slate-200
                  "
                />


                {/* City */}

                <div
                  className="
                    mt-3
                    h-4
                    w-1/2
                    animate-pulse
                    rounded
                    bg-slate-200
                  "
                />


                {/* Address */}

                <div
                  className="
                    mt-4
                    h-4
                    w-full
                    animate-pulse
                    rounded
                    bg-slate-200
                  "
                />

                <div
                  className="
                    mt-2
                    h-4
                    w-5/6
                    animate-pulse
                    rounded
                    bg-slate-200
                  "
                />


                {/* Rating */}

                <div className="mt-4 flex gap-2">

                  <div
                    className="
                      h-5
                      w-16
                      animate-pulse
                      rounded
                      bg-slate-200
                    "
                  />

                  <div
                    className="
                      h-5
                      w-20
                      animate-pulse
                      rounded
                      bg-slate-200
                    "
                  />

                </div>


                {/* Button */}

                <div
                  className="
                    mt-5
                    h-11
                    w-full
                    animate-pulse
                    rounded-xl
                    bg-slate-200
                  "
                />

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}