
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Building2,
  CalendarDays,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Scissors,
  ShieldCheck,
  Stethoscope,
  Video,
  X,
} from "lucide-react";

import {
  compareSurgery,
  type HospitalSurgery,
  type Surgery,
} from "../../api/surgeryApi";
import {
  createSurgeryBookingOrder,
  verifySurgeryBooking,
  type SurgeryBooking,
} from "../../api/surgeryBookingApi";
import { Button } from "../../components/ui/Button";
import { formatCurrency } from "../../utils/formatCurrency";

const pad = (value: number) => String(value).padStart(2, "0");

const toLocalInputValue = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;

const defaultBookingDate = () => {
  const date = new Date(Date.now() + 24 * 60 * 60 * 1000);
  date.setMinutes(0, 0, 0);
  return toLocalInputValue(date);
};

const formatBookingDate = (value: string) =>
  new Date(value).toLocaleString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const getErrorMessage = (error: unknown, fallback: string) => {
  if (axios.isAxiosError(error)) {
    return (
      (error.response?.data as { message?: string } | undefined)?.message ||
      fallback
    );
  }
  if (error instanceof Error) return error.message;
  return fallback;
};

export default function SurgeryComparisonPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [surgery, setSurgery] = useState<Surgery | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [city, setCity] = useState("Noida");
  const [quoteMessage, setQuoteMessage] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const [bookingTarget, setBookingTarget] =
    useState<HospitalSurgery | null>(null);
  const [bookingDate, setBookingDate] = useState(defaultBookingDate);
  const [bookingNotes, setBookingNotes] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [confirmedBooking, setConfirmedBooking] =
    useState<SurgeryBooking | null>(null);

  useEffect(() => {
    const loadSurgery = async () => {
      if (!id) {
        setError("Surgery ID is missing");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await compareSurgery(id);
        setSurgery(response.surgery);
      } catch (err: unknown) {
        const message =
          typeof err === "object" && err !== null && "response" in err
            ? (
                err as {
                  response?: { data?: { message?: string } };
                }
              ).response?.data?.message
            : undefined;

        setError(message || "Unable to load surgery details");
      } finally {
        setLoading(false);
      }
    };

    void loadSurgery();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f7f8]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-700" />
          <p className="mt-4 text-sm text-slate-500">
            Loading surgery details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !surgery) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#f5f7f8] px-5">
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <p className="mb-5 text-red-600">
            {error || "Surgery not found"}
          </p>
          <Button variant="navy" onClick={() => navigate(-1)}>
            Go back
          </Button>
        </div>
      </div>
    );
  }

  const hospitals = surgery.hospitals ?? [];

  const cheapest = hospitals.length
    ? hospitals.reduce((prev, curr) =>
        curr.price < prev.price ? curr : prev
      )
    : null;

  const prices = hospitals.map((item) => item.price);

  const minPrice = prices.length ? Math.min(...prices) : null;
  const maxPrice = prices.length ? Math.max(...prices) : null;

  const faqs = [
    {
      question: "Does insurance cover this surgery?",
      answer:
        "Insurance coverage depends on your policy, medical condition and insurer. Contact your insurance provider and hospital to confirm eligibility and required documents.",
    },
    {
      question: "What is included in the surgery price?",
      answer:
        "The inclusions can differ between hospitals. Ask for an itemized quotation covering surgeon fees, operation theatre charges, room charges, medicines, tests and follow-up visits.",
    },
    {
      question: "How long before I can walk normally?",
      answer:
        "Recovery varies from patient to patient. Your orthopedic surgeon and physiotherapist can provide a recovery timeline based on your condition and treatment plan.",
    },
  ];

  const handleQuoteSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect this form to your quote-request API.
    setQuoteMessage(
      "Your preferred city has been saved in this form. Connect the quote API to submit your request."
    );
  };

  const openBookingModal = (item: HospitalSurgery) => {
    setBookingTarget(item);
    setBookingDate(defaultBookingDate());
    setBookingNotes("");
    setBookingError("");
    setConfirmedBooking(null);
  };

  const closeBookingModal = () => {
    if (bookingLoading) return;
    setBookingTarget(null);
    setBookingError("");
    setConfirmedBooking(null);
  };

  const handleSurgeryBooking = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!bookingTarget) return;

    if (!bookingDate) {
      setBookingError("Please choose a preferred date and time.");
      return;
    }

    setBookingError("");
    setBookingLoading(true);

    try {
      const order = await createSurgeryBookingOrder({
        surgeryId: surgery.id,
        hospitalId: bookingTarget.hospital.id,
        date: new Date(bookingDate).toISOString(),
        notes: bookingNotes.trim() || undefined,
      });

      if (!window.Razorpay) {
        throw new Error(
          "Payment gateway failed to load. Please refresh and try again."
        );
      }

      const checkout = new window.Razorpay({
        key:
          import.meta.env.VITE_RAZORPAY_KEY_ID ||
          "rzp_test_TXvffJUXe6ohaA",
        amount: order.amount,
        currency: order.currency,
        name: "CureVista",
        description: `${surgery.name} at ${bookingTarget.hospital.name}`,
        order_id: order.orderId,
        handler: async (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const result = await verifySurgeryBooking({
              orderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            setConfirmedBooking(result.booking as SurgeryBooking);
          } catch (verifyError: unknown) {
            setBookingError(
              getErrorMessage(
                verifyError,
                "We could not confirm your surgery booking."
              )
            );
          } finally {
            setBookingLoading(false);
          }
        },
        modal: {
          ondismiss: () => {
            setBookingLoading(false);
            setBookingError(
              "Payment was cancelled. Your surgery booking was not confirmed."
            );
          },
        },
      });

      checkout.on("payment.failed", () => {
        setBookingLoading(false);
        setBookingError("Payment failed. Please try again.");
      });

      checkout.open();
    } catch (bookingFailure: unknown) {
      setBookingLoading(false);
      setBookingError(
        getErrorMessage(
          bookingFailure,
          "Unable to start the surgery booking. Please try again."
        )
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7f8] text-slate-800">

      <main className="mx-auto max-w-[1240px] px-4 py-6 sm:px-8 sm:py-8">

        {/* BREADCRUMB */}
        <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <button onClick={() => navigate("/surgeries")} className="hover:text-emerald-700">
            Surgeries
          </button>
          <span>/</span>
          <span>{surgery.category}</span>
          <span>/</span>
          <span className="font-semibold text-slate-800">
            {surgery.name}
          </span>
        </div>

        {/* SURGERY HERO */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">

          <div className="flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center sm:px-7 sm:py-7">

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Scissors size={23} />
              </div>

              <div>
                <span className="mb-1 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-800">
                  {surgery.category || "Surgery"}
                </span>

                <h1 className="text-2xl font-extrabold tracking-tight text-[#152b3b] sm:text-[30px]">
                  {surgery.name}
                </h1>

                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Compare treatment prices across hospitals
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() =>
                  document.getElementById("hospital-prices")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#078575] px-5 text-xs font-bold text-white transition hover:bg-[#066e62]"
              >
                Compare prices
                <ArrowRight size={15} />
              </button>

              <button
                onClick={() => navigate("/doctors")}
                className="flex h-11 items-center justify-center gap-2 rounded-lg border border-emerald-700 px-5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-50"
              >
                <MessageCircle size={15} />
                Talk to a specialist
              </button>
            </div>
          </div>

          {/* SUMMARY STATS */}
          <div className="grid grid-cols-2 border-t border-slate-100 sm:grid-cols-4">

            <div className="border-b border-r border-slate-100 px-5 py-4 sm:border-b-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Price range
              </p>
              <p className="mt-1 text-base font-bold text-[#172b3a]">
                {minPrice !== null
                  ? `${formatCurrency(minPrice)} - ${formatCurrency(maxPrice!)}`
                  : "Not available"}
              </p>
            </div>

            <div className="border-b border-slate-100 px-5 py-4 sm:border-b-0 sm:border-r">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Hospital stay
              </p>
              <p className="mt-1 text-base font-bold text-[#172b3a]">
                Consult hospital
              </p>
            </div>

            <div className="border-r border-slate-100 px-5 py-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Recovery
              </p>
              <p className="mt-1 text-base font-bold text-[#172b3a]">
                Patient dependent
              </p>
            </div>

            <div className="px-5 py-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Anaesthesia
              </p>
              <p className="mt-1 text-base font-bold text-[#172b3a]">
                Consult specialist
              </p>
            </div>

          </div>
        </section>

        {/* MAIN CONTENT GRID */}
        <div className="mt-5 grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.9fr)_minmax(280px,0.95fr)]">

          {/* LEFT COLUMN */}
          <div className="min-w-0 space-y-5">

            {/* HOSPITAL PRICE COMPARISON */}
            <section
              id="hospital-prices"
              className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-[#172b3a]">
                    Compare hospital prices
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Find the right hospital for your treatment
                  </p>
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-800">
                  {hospitals.length} Hospitals
                </span>
              </div>

              {hospitals.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 py-12 text-center">
                  <Building2 className="mx-auto text-slate-300" size={34} />
                  <h3 className="mt-3 font-bold text-slate-700">
                    No hospitals available
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Hospital pricing for this surgery is not available yet.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {hospitals.map((item) => {
                    const isCheapest = cheapest?.id === item.id;

                    return (
                      <article
                        key={item.id}
                        className="flex flex-col gap-4 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                            <Building2 size={21} />
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="truncate text-sm font-bold text-[#172b3a]">
                                {item.hospital.name}
                              </h3>

                              {isCheapest && (
                                <span className="rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-bold text-emerald-800">
                                  Best price
                                </span>
                              )}
                            </div>

                            <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                              <MapPin size={13} />
                              {item.hospital.city || "Location unavailable"}
                            </p>

                            {item.hospital.address && (
                              <p className="mt-1 truncate text-[11px] text-slate-400">
                                {item.hospital.address}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3 sm:justify-end sm:gap-5">
                          <div className="sm:text-right">
                            <p className="text-[10px] text-slate-500">
                              Estimated starting price
                            </p>
                            <p className="mt-1 text-lg font-extrabold text-[#172b3a]">
                              {formatCurrency(item.price)}
                            </p>
                          </div>

                          <button
                            onClick={() => openBookingModal(item)}
                            className="h-10 shrink-0 rounded-lg bg-[#078575] px-4 text-xs font-bold text-white transition hover:bg-[#066e62]"
                          >
                            Book surgery
                          </button>

                          <button
                            onClick={() =>
                              navigate(`/hospitals/${item.hospital.id}`)
                            }
                            className="h-10 shrink-0 rounded-lg border border-slate-300 px-4 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                          >
                            View hospital
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {hospitals.length > 0 && (
                <div className="mt-5 flex gap-2 rounded-lg bg-slate-50 p-3">
                  <ShieldCheck size={16} className="mt-0.5 shrink-0 text-emerald-700" />
                  <p className="text-[10px] leading-5 text-slate-500">
                    Prices are estimated starting prices. Final charges may vary
                    depending on the patient's condition, treatment plan,
                    room category, medicines and additional hospital services.
                  </p>
                </div>
              )}
            </section>

            {/* ABOUT SURGERY */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Activity size={19} />
                </div>

                <h2 className="text-base font-bold text-[#172b3a]">
                  About this surgery
                </h2>
              </div>

              <p className="mt-3 text-[13px] leading-7 text-slate-500">
                {surgery.description ||
                  `${surgery.name} is a surgical procedure. Consult an appropriate specialist to understand its suitability, treatment options and expected outcome.`}
              </p>
            </section>

            {/* PROCEDURE STEPS */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <CalendarDays size={19} />
                </div>

                <h2 className="text-base font-bold text-[#172b3a]">
                  How the procedure works
                </h2>
              </div>

              <div className="mt-6 space-y-5">
                {[
                  {
                    title: "Consultation & tests",
                    description:
                      "Meet your specialist and discuss the required medical evaluation.",
                    icon: Stethoscope,
                  },
                  {
                    title: "Surgery day",
                    description:
                      "Your surgical team will explain the procedure and preparation.",
                    icon: Scissors,
                  },
                  {
                    title: "Hospital stay",
                    description:
                      "Your medical team will monitor you after the procedure.",
                    icon: Building2,
                  },
                  {
                    title: "Recovery & follow-up",
                    description:
                      "Follow your doctor's recovery and follow-up instructions.",
                    icon: Clock,
                  },
                ].map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <div key={step.title} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
                          <Icon size={17} />
                        </div>

                        {index !== 3 && (
                          <div className="mt-2 h-7 w-px bg-slate-200" />
                        )}
                      </div>

                      <div className="pb-2">
                        <h3 className="text-sm font-bold text-[#172b3a]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* FAQ */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-4 text-base font-bold text-[#172b3a]">
                Frequently asked questions
              </h2>

              <div className="divide-y divide-slate-100">
                {faqs.map((faq, index) => (
                  <div key={index}>
                    <button
                      onClick={() =>
                        setOpenFaq(openFaq === index ? null : index)
                      }
                      className="flex w-full items-center justify-between gap-4 py-4 text-left"
                    >
                      <span className="text-[13px] font-semibold text-[#172b3a]">
                        {faq.question}
                      </span>

                      <ChevronDown
                        size={17}
                        className={`shrink-0 text-slate-500 transition-transform ${
                          openFaq === index ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {openFaq === index && (
                      <p className="pb-4 pr-5 text-xs leading-6 text-slate-500">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* RIGHT COLUMN */}
          <aside className="space-y-5 lg:sticky lg:top-[86px]">

            {/* GET A QUOTE */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-bold text-[#172b3a]">
                Get a free quote
              </h2>

              <p className="mt-2 text-xs leading-5 text-slate-500">
                Share your details and get information about available
                treatment options and hospital pricing.
              </p>

              <form onSubmit={handleQuoteSubmit} className="mt-5">
                <label
                  htmlFor="preferred-city"
                  className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-slate-600"
                >
                  Preferred city
                </label>

                <input
                  id="preferred-city"
                  type="text"
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    setQuoteMessage("");
                  }}
                  placeholder="Enter your city"
                  required
                  className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                />

                <button
                  type="submit"
                  className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#078575] text-xs font-bold text-white transition hover:bg-[#066e62]"
                >
                  Request quote
                  <ArrowRight size={15} />
                </button>

                {quoteMessage && (
                  <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                    {quoteMessage}
                  </p>
                )}
              </form>

              <p className="mt-4 flex items-center gap-2 text-[10px] text-slate-400">
                <ShieldCheck size={14} />
                Your information stays private.
              </p>
            </section>

            {/* SECOND OPINION */}
            <section className="rounded-2xl bg-[#064d43] p-5 text-white shadow-sm sm:p-6">
              <div className="flex items-center gap-2">
                <Video size={20} />
                <h2 className="text-base font-bold">
                  Need a second opinion?
                </h2>
              </div>

              <p className="mt-2 text-xs leading-5 text-emerald-100">
                Talk to an orthopedic specialist through a video consultation.
              </p>

              <button
                onClick={() => navigate("/video-consult")}
                className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-white text-xs font-bold text-[#064d43] transition hover:bg-emerald-50"
              >
                <Video size={16} />
                Book video consult
              </button>
            </section>

            {/* SPECIALIST HELP */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Stethoscope size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#172b3a]">
                    Not sure which hospital to choose?
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Compare hospitals and discuss your options with a
                    qualified specialist.
                  </p>

                  <button
                    onClick={() => navigate("/doctors")}
                    className="mt-3 flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-900"
                  >
                    Explore doctors
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </section>

          </aside>
        </div>
      </main>

      {/* BOOK SURGERY MODAL */}
      {bookingTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Scissors size={20} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#172b3a]">
                    {confirmedBooking ? "Booking confirmed" : "Book surgery"}
                  </h2>
                  <p className="text-xs text-slate-500">{surgery.name}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeBookingModal}
                disabled={bookingLoading}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {confirmedBooking ? (
              <div className="p-5 sm:p-6">
                <div className="rounded-xl bg-emerald-50 p-4 text-center">
                  <ShieldCheck className="mx-auto text-emerald-700" size={30} />
                  <h3 className="mt-2 text-base font-bold text-emerald-900">
                    Payment successful
                  </h3>
                  <p className="mt-1 text-xs text-emerald-800">
                    Your surgery booking is confirmed and now appears on your
                    dashboard.
                  </p>
                </div>

                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-slate-500">Surgery</dt>
                    <dd className="text-right font-semibold text-[#172b3a]">
                      {confirmedBooking.surgery.name}
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-slate-500">Hospital</dt>
                    <dd className="text-right font-semibold text-[#172b3a]">
                      {confirmedBooking.hospital.name}
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-slate-500">Date &amp; time</dt>
                    <dd className="text-right font-semibold text-[#172b3a]">
                      {formatBookingDate(confirmedBooking.date)}
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-slate-500">Amount paid</dt>
                    <dd className="text-right font-semibold text-[#172b3a]">
                      {formatCurrency(confirmedBooking.amount)}
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-slate-500">Booking ID</dt>
                    <dd className="text-right text-xs font-medium text-slate-600">
                      {confirmedBooking.id}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => navigate("/patient/dashboard")}
                    className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#078575] text-xs font-bold text-white transition hover:bg-[#066e62]"
                  >
                    View on dashboard
                    <ArrowRight size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={closeBookingModal}
                    className="h-11 flex-1 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSurgeryBooking} className="p-5 sm:p-6">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="flex items-center gap-2 text-sm font-semibold text-[#172b3a]">
                    <Building2 size={16} className="text-emerald-700" />
                    {bookingTarget.hospital.name}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <MapPin size={13} />
                    {bookingTarget.hospital.city || "Location unavailable"}
                  </p>
                  <div className="mt-3 flex items-end justify-between border-t border-slate-200 pt-3">
                    <span className="text-xs text-slate-500">
                      Surgery cost
                    </span>
                    <span className="text-lg font-extrabold text-[#172b3a]">
                      {formatCurrency(bookingTarget.price)}
                    </span>
                  </div>
                </div>

                <label
                  htmlFor="surgery-date"
                  className="mt-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-600"
                >
                  <CalendarDays size={14} />
                  Preferred date &amp; time
                </label>
                <input
                  id="surgery-date"
                  type="datetime-local"
                  value={bookingDate}
                  min={toLocalInputValue(new Date())}
                  onChange={(e) => {
                    setBookingDate(e.target.value);
                    setBookingError("");
                  }}
                  required
                  className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                />

                <label
                  htmlFor="surgery-notes"
                  className="mt-4 block text-[10px] font-bold uppercase tracking-wider text-slate-600"
                >
                  Notes (optional)
                </label>
                <textarea
                  id="surgery-notes"
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                  rows={3}
                  placeholder="Any medical details the hospital should know"
                  className="mt-2 w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                />

                <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3">
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock size={14} />
                    Pay now to confirm
                  </span>
                  <span className="font-extrabold text-[#172b3a]">
                    {formatCurrency(bookingTarget.price)}
                  </span>
                </div>

                {bookingError && (
                  <p className="mt-4 rounded-lg bg-red-50 p-3 text-xs leading-5 text-red-700">
                    {bookingError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={bookingLoading}
                  className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#078575] text-xs font-bold text-white transition hover:bg-[#066e62] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {bookingLoading ? "Opening payment..." : "Pay & book surgery"}
                  {!bookingLoading && <ArrowRight size={15} />}
                </button>

                <p className="mt-3 flex items-center justify-center gap-2 text-[10px] text-slate-400">
                  <ShieldCheck size={13} />
                  Secure payment powered by Razorpay
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
