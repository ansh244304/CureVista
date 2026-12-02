import { Activity, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const exploreLinks = [
  { label: "Find a doctor", to: "/doctors" },
  { label: "Browse hospitals", to: "/hospitals" },
  { label: "Compare surgeries", to: "/surgeries" },
  { label: "Book an appointment", to: "/appointments" },
  { label: "Video consultation", to: "/video-consult" },
];

const accountLinks = [
  { label: "Patient dashboard", to: "/patient/dashboard" },
  { label: "Doctor dashboard", to: "/doctor/dashboard" },
  { label: "My reports", to: "/reports" },
  { label: "Upload reports", to: "/upload-reports" },
  { label: "My profile", to: "/profile" },
];

const companyLinks = [
  { label: "About CureVista", to: "/about" },
  { label: "Contact us", to: "/contact" },
  { label: "Sign in", to: "/login" },
  { label: "Create account", to: "/signup" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="border-t border-white/5">
        <div className="cv-container grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.2fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700">
                <Activity className="h-5 w-5 text-white" strokeWidth={2.4} />
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                Cure<span className="text-brand-400">Vista</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
              Discover trusted hospitals and doctors, compare surgery prices, book appointments and meet your care
              team over secure video — all in one place.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-400" /> Secure &amp; private
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300">
                <Clock className="h-3.5 w-3.5 text-brand-400" /> Care in minutes
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Explore</h2>
            <div className="mt-5 grid gap-3 text-sm">
              {exploreLinks.map((link) => (
                <Link key={link.to} className="w-fit text-slate-400 transition hover:text-white" to={link.to}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Account</h2>
            <div className="mt-5 grid gap-3 text-sm">
              {accountLinks.map((link) => (
                <Link key={link.to} className="w-fit text-slate-400 transition hover:text-white" to={link.to}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Company</h2>
            <div className="mt-5 grid gap-3 text-sm">
              {companyLinks.map((link) => (
                <Link key={link.to} className="w-fit text-slate-400 transition hover:text-white" to={link.to}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Contact</h2>
            <div className="mt-5 grid gap-3.5 text-sm text-slate-400">
              <a className="flex items-center gap-2.5 transition hover:text-white" href="mailto:support@curevista.com">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" /> support@curevista.com
              </a>
              <a className="flex items-center gap-2.5 transition hover:text-white" href="tel:+911800123456">
                <Phone className="h-4 w-4 shrink-0 text-brand-400" /> 1800 123 456
              </a>
              <span className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" /> Available across 500+ partner
                hospitals in India
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="cv-container flex flex-col items-center justify-between gap-3 py-5 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} CureVista. All rights reserved.</p>
          <p>Healthcare, better connected.</p>
        </div>
      </div>
    </footer>
  );
}
