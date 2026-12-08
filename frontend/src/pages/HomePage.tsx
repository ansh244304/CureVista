import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarCheck,
  Clock,
  FileText,
  HeartPulse,
  IndianRupee,
  MapPin,
  MessageSquareHeart,
  MonitorSmartphone,
  PhoneCall,
  ScanLine,
  ShieldCheck,
  Star,
  Stethoscope,
  Users,
  Video,
} from "lucide-react";
import useDoctors from "../hooks/useDoctors";
import useHospitals from "../hooks/useHospitals";
import useSurgeries from "../hooks/useSurgeries";
import { formatCurrency } from "../utils/formatCurrency";
import DnaHelix from "../components/ui/DnaHelix";
import { SectionHeading } from "../components/ui/SectionHeading";

const STATS = [
  { label: "Partner hospitals", value: "500+" },
  { label: "Verified doctors", value: "8,200+" },
  { label: "Appointments booked", value: "40,000+" },
  { label: "Patients saved", value: "₹12L+" },
];

const FEATURES = [
  {
    icon: Stethoscope,
    title: "Find the right doctor",
    text: "Browse verified specialists by rating, experience and fee — then book in a couple of taps.",
    to: "/doctors",
    tag: "Doctors",
  },
  {
    icon: Building2,
    title: "Trusted hospitals",
    text: "Explore partner hospitals with real profiles, contact details and the specialists they host.",
    to: "/hospitals",
    tag: "Hospitals",
  },
  {
    icon: IndianRupee,
    title: "Compare surgery prices",
    text: "See what the same surgery costs across hospitals and pick the care that fits your budget.",
    to: "/surgeries",
    tag: "Surgeries",
  },
  {
    icon: CalendarCheck,
    title: "Book & pay securely",
    text: "Pick a slot, pay the consultation fee with Razorpay, and get instant confirmation.",
    to: "/appointments",
    tag: "Appointments",
  },
  {
    icon: Video,
    title: "Video consultation",
    text: "Meet your doctor over a secure, encrypted video call from home — no downloads needed.",
    to: "/video-consult",
    tag: "Telehealth",
  },
  {
    icon: FileText,
    title: "Reports & health profile",
    text: "Upload reports, keep your history in one place, and share it with your care team anytime.",
    to: "/reports",
    tag: "Records",
  },
];

const STEPS = [
  {
    step: "01",
    icon: ScanLine,
    title: "Search & compare",
    text: "Find doctors, hospitals and surgery options with transparent pricing and reviews.",
  },
  {
    step: "02",
    icon: CalendarCheck,
    title: "Book your slot",
    text: "Choose a convenient time and pay securely online or at the clinic.",
  },
  {
    step: "03",
    icon: Video,
    title: "Consult anywhere",
    text: "Visit in person or join a HD video consultation from home.",
  },
  {
    step: "04",
    icon: FileText,
    title: "Stay on track",
    text: "Keep reports, prescriptions and follow-ups organised in your health profile.",
  },
];

const SPECIALTIES = [
  "Cardiology",
  "Dermatology",
  "Orthopedics",
  "Pediatrics",
  "Gynecology",
  "Neurology",
  "ENT",
  "Ophthalmology",
  "General Physician",
  "Dentistry",
];

const TESTIMONIALS = [
  {
    name: "Ananya Sharma",
    place: "Pune",
    quote:
      "Compared three hospitals for my father's knee surgery and saved over ₹80,000. Booking and video follow-ups were seamless.",
  },
  {
    name: "Rahul Verma",
    place: "Jaipur",
    quote:
      "I consulted a dermatologist over video within an hour of signing up. The prescription and report sharing just works.",
  },
  {
    name: "Meera Nair",
    place: "Kochi",
    quote:
      "Finally one app for appointments, reports and my whole family's health profile. The doctors are genuinely verified.",
  },
];

function FeatureCard({
  icon: Icon,
  title,
  text,
  to,
  tag,
}: {
  icon: typeof Stethoscope;
  title: string;
  text: string;
  to: string;
  tag: string;
}) {
  return (
    <Link to={to} className="group cv-card-hover flex h-full flex-col p-6 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
          <Icon className="h-6 w-6" />
        </span>
        <span className="cv-chip bg-slate-50 text-slate-500 ring-1 ring-slate-200">{tag}</span>
      </div>
      <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">{text}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
        Explore <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export default function HomePage() {
  const { doctors, loading: doctorsLoading } = useDoctors();
  const { hospitals, loading: hospitalsLoading } = useHospitals();
  const { surgeries } = useSurgeries();

  const featuredDoctors = doctors.slice(0, 3);
  const featuredHospitals = hospitals.slice(0, 3);
  const featuredSurgeries = [...surgeries]
    .filter((s) => typeof s.basePrice === "number")
    .sort((a, b) => a.basePrice - b.basePrice)
    .slice(0, 3);

  return (
    <div className="cv-fade-in">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/80 via-white to-slate-50">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_70%_10%,rgba(20,184,154,0.14),transparent)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-navy-100/60 blur-3xl"
        />

        <div className="cv-container relative grid items-center gap-14 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24 lg:pt-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-700 shadow-sm">
              <HeartPulse className="h-3.5 w-3.5" />
              Trusted care, transparent pricing
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem]">
              Your health deserves
              <span className="block bg-gradient-to-r from-brand-600 to-navy-800 bg-clip-text text-transparent">
                clarity and expert care.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
              Find verified doctors and hospitals, compare surgery prices before you decide, book appointments and
              consult over secure video — CureVista brings your entire care journey into one place.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/doctors" className="cv-btn cv-btn-lg">
                <Stethoscope className="h-5 w-5" /> Find a doctor
              </Link>
              <Link to="/surgeries" className="cv-btn-outline cv-btn-lg">
                <IndianRupee className="h-5 w-5" /> Compare surgery prices
              </Link>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:max-w-none">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-extrabold tracking-tight text-navy-900">{stat.value}</p>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="pointer-events-none absolute -inset-x-12 -top-20 -bottom-10 z-0 hidden md:block" aria-hidden="true">
              <DnaHelix className="h-full w-full opacity-90" />
            </div>
            <div className="cv-card relative z-10 overflow-hidden p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="cv-eyebrow">Care dashboard</p>
                  <p className="mt-1 text-lg font-bold text-slate-900">Good morning, Aarav</p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <HeartPulse className="h-6 w-6" />
                </span>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { icon: CalendarCheck, label: "Upcoming", value: "2" },
                  { icon: FileText, label: "Reports", value: "8" },
                  { icon: Video, label: "Video visits", value: "3" },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl bg-slate-50 p-3 text-center ring-1 ring-slate-100">
                    <item.icon className="mx-auto h-5 w-5 text-brand-600" />
                    <p className="mt-1.5 text-lg font-bold text-slate-900">{item.value}</p>
                    <p className="text-[11px] font-medium text-slate-500">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-sm">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-50 text-navy-700">
                    <Stethoscope className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900">Dr. Kavita Rao</p>
                    <p className="truncate text-xs text-slate-500">Cardiology · Today, 4:30 PM</p>
                  </div>
                  <span className="cv-chip bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">Confirmed</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-sm">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                    <Video className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900">Video follow-up</p>
                    <p className="truncate text-xs text-slate-500">Dr. Arjun Mehta · Fri, 11:00 AM</p>
                  </div>
                  <span className="cv-chip bg-brand-50 text-brand-700 ring-1 ring-brand-100">Join soon</span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-2xl bg-navy-900 px-4 py-3 text-xs font-medium text-navy-100">
                <ShieldCheck className="h-4 w-4 text-brand-400" />
                End-to-end encrypted consultations · Your data stays private
              </div>
            </div>

            <div className="cv-float absolute -bottom-5 -left-5 hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:flex sm:items-center sm:gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">4.9 / 5</p>
                <p className="text-[11px] text-slate-500">Average doctor rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="cv-section bg-slate-50">
        <div className="cv-container">
          <SectionHeading
            eyebrow="Everything in one place"
            title="A complete healthcare experience"
            subtitle="From finding the right specialist to comparing costs and meeting your doctor online — every step of your care journey is covered."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="cv-section bg-white">
        <div className="cv-container">
          <SectionHeading
            eyebrow="How it works"
            title="Care in four simple steps"
            subtitle="No queues, no guesswork — just clear, connected healthcare."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item) => (
              <div key={item.step} className="relative cv-card p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-white">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-3xl font-extrabold text-slate-100">{item.step}</span>
                </div>
                <h3 className="mt-5 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURED DOCTORS ================= */}
      {!doctorsLoading && featuredDoctors.length > 0 && (
        <section className="cv-section bg-slate-50">
          <div className="cv-container">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                align="left"
                eyebrow="Top-rated"
                title="Consult experienced doctors"
                subtitle="Verified specialists across departments, ready to book."
              />
              <Link to="/doctors" className="cv-btn-outline">
                View all doctors <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featuredDoctors.map((doctor) => (
                <Link key={doctor.id} to={`/doctors/${doctor.id}`} className="group cv-card-hover p-6">
                  <div className="flex items-start gap-4">
                    {doctor.user?.image ? (
                      <img
                        src={doctor.user.image}
                        alt={doctor.user.name}
                        className="h-14 w-14 rounded-2xl object-cover ring-2 ring-brand-100"
                      />
                    ) : (
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-lg font-bold text-white">
                        {doctor.user?.name?.charAt(0) || "D"}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <h3 className="truncate font-bold text-slate-900">{doctor.user?.name || "Doctor"}</h3>
                        <BadgeCheck className="h-4 w-4 shrink-0 text-brand-500" />
                      </div>
                      <p className="truncate text-sm font-medium text-brand-700">{doctor.specialization}</p>
                      <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-slate-500">
                        <Building2 className="h-3.5 w-3.5" /> {doctor.hospital?.name || "Partner hospital"}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-3 divide-x divide-slate-100 rounded-xl bg-slate-50 py-3 text-center ring-1 ring-slate-100">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{doctor.experienceYrs} yrs</p>
                      <p className="text-[11px] text-slate-500">Experience</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {typeof doctor.rating === "number" ? `${doctor.rating.toFixed(1)}★` : "New"}
                      </p>
                      <p className="text-[11px] text-slate-500">Rating</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{formatCurrency(doctor.consultationFee)}</p>
                      <p className="text-[11px] text-slate-500">Fee</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= SPECIALTIES + HOSPITALS ================= */}
      <section className="cv-section bg-white">
        <div className="cv-container grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Specialties" title="Care for every need" />
            <div className="mt-8 flex flex-wrap gap-2.5">
              {SPECIALTIES.map((specialty) => (
                <Link
                  key={specialty}
                  to="/doctors"
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                >
                  {specialty}
                </Link>
              ))}
            </div>
            {!hospitalsLoading && featuredHospitals.length > 0 && (
              <div className="mt-10 space-y-3">
                {featuredHospitals.map((hospital) => (
                  <Link
                    key={hospital.id}
                    to={`/hospitals/${hospital.id}`}
                    className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-200 hover:bg-brand-50/40"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                      <Building2 className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold text-slate-900">{hospital.name}</p>
                      <p className="flex items-center gap-1 truncate text-xs text-slate-500">
                        <MapPin className="h-3.5 w-3.5" /> {hospital.city}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-300" />
                  </Link>
                ))}
              </div>
            )}
            <Link to="/hospitals" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
              Browse all hospitals <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-navy-900 p-8 text-white sm:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/20 blur-3xl"
            />
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-brand-200">
              <IndianRupee className="h-3.5 w-3.5" /> Price transparency
            </span>
            <h3 className="mt-5 text-2xl font-extrabold leading-snug sm:text-3xl">
              Know the cost of your surgery before you commit
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              CureVista lists procedure prices across partner hospitals so you can compare and save — without
              compromising on quality of care.
            </p>

            {featuredSurgeries.length > 0 ? (
              <div className="mt-8 space-y-3">
                {featuredSurgeries.map((surgery) => (
                  <Link
                    key={surgery.id}
                    to={`/surgeries/${surgery.id}/compare`}
                    className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 px-4 py-3.5 ring-1 ring-white/10 transition hover:bg-white/10"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-white">{surgery.name}</p>
                      <p className="truncate text-xs text-slate-400">{surgery.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-brand-300">from {formatCurrency(surgery.basePrice)}</p>
                      <p className="text-[11px] text-slate-400">Compare options</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-2xl bg-white/5 px-4 py-6 text-center ring-1 ring-white/10">
                <p className="text-sm text-slate-300">Knee replacement · Heart surgery · Cataract · and more</p>
              </div>
            )}

            <Link
              to="/surgeries"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-400"
            >
              Compare surgery prices <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= WHY CUREVISTA ================= */}
      <section className="cv-section bg-slate-50">
        <div className="cv-container">
          <SectionHeading
            eyebrow="Why CureVista"
            title="Built on trust, designed for you"
            subtitle="Healthcare decisions are personal. We make them informed, transparent and within your reach."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: BadgeCheck,
                title: "Verified professionals",
                text: "Every doctor and hospital on CureVista is credential-checked before going live.",
              },
              {
                icon: IndianRupee,
                title: "Transparent pricing",
                text: "Consultation fees and surgery costs listed upfront — no surprises later.",
              },
              {
                icon: MonitorSmartphone,
                title: "Care from anywhere",
                text: "Secure video consultations work right in your browser on any device.",
              },
              {
                icon: ShieldCheck,
                title: "Private by design",
                text: "Your records and conversations are protected with bank-grade security.",
              },
            ].map((item) => (
              <div key={item.title} className="cv-card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="cv-section bg-white">
        <div className="cv-container">
          <SectionHeading
            eyebrow="Patient stories"
            title="Loved by patients across India"
            subtitle="Real experiences from people who found the right care through CureVista."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure key={item.name} className="cv-card flex h-full flex-col p-6 sm:p-7">
                <MessageSquareHeart className="h-6 w-6 text-brand-400" />
                <blockquote className="mt-4 flex-1 text-sm leading-6 text-slate-600">“{item.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white">
                    {item.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.place}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA BAND ================= */}
      <section className="relative overflow-hidden bg-gradient-to-r from-brand-700 via-brand-600 to-navy-900">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-white/10 blur-3xl"
        />
        <div className="cv-container relative flex flex-col items-start justify-between gap-8 py-14 lg:flex-row lg:items-center lg:py-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to take charge of your health?
            </h2>
            <p className="mt-3 text-base leading-7 text-brand-100">
              Join thousands of patients who book trusted care, compare prices and consult doctors from home.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-brand-700 shadow-lg transition hover:bg-brand-50"
              >
                Create free account <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <PhoneCall className="h-4 w-4" /> Talk to us
              </Link>
            </div>
          </div>
          <div className="grid w-full max-w-sm grid-cols-2 gap-3 lg:w-auto">
            {[
              { icon: Clock, label: "Appointments in minutes" },
              { icon: Users, label: "8,200+ verified doctors" },
              { icon: Video, label: "HD video consults" },
              { icon: FileText, label: "Reports in one place" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2.5 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/10">
                <item.icon className="h-4 w-4 shrink-0 text-brand-200" />
                <span className="text-xs font-semibold text-white">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
