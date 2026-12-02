import { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  Video,
  ArrowRight,
  RefreshCw,
  Camera,
  Mic,
  ShieldCheck,
} from "lucide-react";
import { getMyAppointments } from "../../api/appointmentApi";
import axios from "axios";

import { PageHeader } from "../../components/ui/SectionHeading";
import { StatusBadge } from "../../components/ui/Badge";
import { LinkButton } from "../../components/ui/Button";

type Appointment = {
  id: string;
  date: string;
  status: string;
  reason?: string;
  doctor?: { user?: { name?: string }; specialization?: string };
};

const steps = [
  {
    icon: Camera,
    title: "Allow access",
    text: "Grant camera and microphone permission when your browser prompts you.",
  },
  {
    icon: Mic,
    title: "Join the room",
    text: "Open a confirmed appointment and enter the secure consultation room.",
  },
  {
    icon: ShieldCheck,
    title: "Connect securely",
    text: "Your session runs on CureVista's existing WebRTC and Socket.IO channel.",
  },
];

export default function VideoConsultPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    void getMyAppointments()
      .then((response) => {
        if (active) setAppointments(response.appointments ?? []);
      })
      .catch((requestError: unknown) => {
        console.error("VIDEO CONSULT APPOINTMENTS ERROR:", requestError);
        if (active) {
          setError(axios.isAxiosError(requestError) ? requestError.response?.data?.message ?? "Unable to load your consultations." : "Unable to load your consultations.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const confirmed = appointments.filter((appointment) => appointment.status === "CONFIRMED");

  return (
    <div className="cv-fade-in">
      <PageHeader
        eyebrow="CureVista Connect"
        title="Your consultation room, ready when you are."
        subtitle="Join a secure video consultation from a confirmed appointment. Your existing appointment and backend session determine access."
      />

      <div className="cv-container py-10 sm:py-14">
        {/* HOW IT WORKS */}

        <div className="rounded-3xl bg-navy-900 p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-400/20">
                <Video className="h-5 w-5 text-brand-200" />
              </span>
              <h2 className="text-xl font-semibold">How it works</h2>
            </div>

            <LinkButton
              to="/appointments"
              variant="primary"
              className="shrink-0 bg-brand-400 text-navy-900 hover:bg-brand-300"
            >
              View appointments <ArrowRight className="h-4 w-4" />
            </LinkButton>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.title}
                className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-400/20 text-brand-200">
                  <step.icon className="h-4 w-4" />
                </span>
                <h3 className="mt-3 font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-300">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CONFIRMED CONSULTATIONS */}

        <section className="mt-12">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-navy-900">
              Confirmed consultations
            </h2>
            <span className="rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-800">
              {confirmed.length} available
            </span>
          </div>

          {loading && (
            <div className="mt-6 flex items-center gap-3 text-slate-500">
              <RefreshCw className="h-5 w-5 animate-spin" /> Loading
              appointments...
            </div>
          )}

          {error && (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {!loading && !error && confirmed.length === 0 && (
            <div className="cv-card mt-6 p-8 text-slate-600">
              No confirmed video consultations yet. Book an appointment and
              return here once your doctor confirms it.
            </div>
          )}

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {confirmed.map((appointment) => (
              <article key={appointment.id} className="cv-card">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-navy-900">
                      Dr. {appointment.doctor?.user?.name ?? "Your doctor"}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {appointment.doctor?.specialization ??
                        "Healthcare consultation"}
                    </p>
                  </div>

                  <StatusBadge status={appointment.status} />
                </div>

                <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-600">
                  <span className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-brand-700" />{" "}
                    {new Date(appointment.date).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-brand-700" />{" "}
                    {new Date(appointment.date).toLocaleTimeString([], {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </span>
                </div>

                <LinkButton
                  to={`/appointments/${appointment.id}/video`}
                  className="mt-6 w-full"
                >
                  <Video className="h-4 w-4" /> Join video consultation
                </LinkButton>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
