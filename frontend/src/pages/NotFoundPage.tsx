// // src/pages/NotFoundPage.tsx

// import { Link } from "react-router-dom";
// import { ArrowLeft } from "lucide-react";

// export default function NotFoundPage() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">

//       <div className="text-center">

//         <p className="text-7xl font-black text-teal-600">
//           404
//         </p>

//         <h1 className="mt-4 text-3xl font-bold text-slate-900">
//           Page Not Found
//         </h1>

//         <p className="mt-3 text-slate-500">
//           The page you're looking for doesn't exist.
//         </p>

//         <Link
//           to="/"
//           className="mt-7 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 font-semibold text-white hover:bg-teal-700"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back Home
//         </Link>

//       </div>

//     </div>
//   );
// }
import { Link } from "react-router-dom";
import { useRef, useState } from "react";
import { ArrowLeft, HeartPulse } from "lucide-react";

const FOREST = "#0B4F3F";
const FOREST_DARK = "#082E24";
const MINT = "#34D399";
const BG = "#F4FAF7";
const LINE = "#DCEEE6";
const INK = "#0F1D18";
const MUTE = "#5C6F67";

export default function NotFoundPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: py * -8, y: px * 8 });
  }

  return (
    <div
      className="flex min-h-screen items-center justify-center px-6"
      style={{ background: BG }}
    >
      <div className="text-center" style={{ perspective: "1000px" }}>
        {/* flatlined ECG — signal lost, ties to subject */}
        <div
          ref={ref}
          onMouseMove={handleMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl"
          style={{
            background: `linear-gradient(160deg, ${FOREST} 0%, ${FOREST_DARK} 100%)`,
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: "transform 150ms ease-out",
            boxShadow: "0 30px 60px -20px rgba(11,79,63,0.4)",
          }}
        >
          <HeartPulse className="h-10 w-10" style={{ color: MINT }} />
        </div>

        <svg
          className="mx-auto mb-2 opacity-60"
          width="180"
          height="24"
          viewBox="0 0 180 24"
        >
          <path
            d="M0 12 L60 12 L70 4 L80 20 L90 12 L180 12"
            fill="none"
            stroke={LINE}
            strokeWidth="2"
          />
        </svg>

        <p
          style={{
            fontFamily: "Georgia, 'Iowan Old Style', serif",
            fontWeight: 700,
            fontSize: 84,
            lineHeight: 1,
            color: FOREST,
            letterSpacing: "-0.02em",
          }}
        >
          404
        </p>

        <h1
          className="mt-4 text-3xl"
          style={{ fontWeight: 700, color: INK }}
        >
          Page Not Found
        </h1>

        <p className="mt-3" style={{ color: MUTE }}>
          The page you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[15px]"
          style={{ background: FOREST, color: "#FFFFFF", fontWeight: 600 }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back Home
        </Link>
      </div>
    </div>
  );
}