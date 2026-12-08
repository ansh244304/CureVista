// src/pages/Appointments/BookAppointmentPage.tsx

import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

import {
  Clock,
  IndianRupee,
  ShieldCheck,
  UserRound,
  CheckCircle2,
  CalendarDays,
  Video,
} from "lucide-react";

import { createPaymentOrder, verifyPayment } from "../../api/paymentApi";

import { Field, Input, Textarea } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, callback: (response: unknown) => void) => void;
    };
  }
}

export default function BookAppointmentPage() {
  const { doctorId } = useParams();
  const [searchParams] = useSearchParams();

  const hospitalName = searchParams.get("hospitalName");

  const navigate = useNavigate();

  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<{
    id: string; date: string; appointmentFee: number; doctorId: string;
    doctor?: { user?: { name?: string } };
  } | null>(null);

  // ==========================================
  // BOOK APPOINTMENT
  // ==========================================

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!doctorId) {
      setError("Doctor is missing.");
      return;
    }

    if (!date) {
      setError("Please select appointment date and time.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      /*
       * datetime-local gives:
       *
       * 2026-08-25T10:30
       *
       * Convert to ISO:
       *
       * 2026-08-25T05:00:00.000Z
       */

      const isoDate = new Date(date).toISOString();

      console.log("Appointment request:", {
        doctorId,
        date: isoDate,
        reason,
        notes,
      });

      const order = await createPaymentOrder({
        doctorId,
        date: isoDate,
        reason: reason.trim() || undefined,
        notes: notes.trim() || undefined,
      });
      if (!window.Razorpay) throw new Error("Payment gateway failed to load. Please refresh and try again.");
      const checkout = new window.Razorpay({
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_TXvffJUXe6ohaA",
        amount: order.amount,
        currency: order.currency,
        name: "CureVista",
        description: "Doctor consultation",
        order_id: order.orderId,
        handler: async (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) => {
          try {
            const result = await verifyPayment({
              orderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            setSuccess(result.appointment);
          } catch (verifyError: unknown) {
            setError((verifyError as { response?: { data?: { message?: string } } })?.response?.data?.message || "Payment verification failed. Appointment was not created.");
          } finally { setLoading(false); }
        },
        modal: { ondismiss: () => { setError("Payment cancelled. No appointment was created."); setLoading(false); } },
      });
      checkout.on("payment.failed", () => {
        setError("Payment failed. No appointment was created.");
        setLoading(false);
      });
      checkout.open();
      return;

    } catch (err: unknown) {
      const responseError = err as {
        response?: { status?: number; data?: { message?: string } };
      };

      console.error("Appointment error:", err);

      console.log("STATUS:", responseError.response?.status);

      console.log("BACKEND RESPONSE:", responseError.response?.data);

      setError(
        responseError.response?.data?.message || "Unable to book appointment."
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="cv-fade-in min-h-[calc(100vh-5rem)] bg-slate-50">
      {!success && (
        <section className="border-b border-slate-200 bg-gradient-to-br from-brand-50 via-white to-white">
          <div className="cv-container py-8 sm:py-10">
            <div className="mx-auto flex max-w-5xl flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="cv-eyebrow mb-2">Appointment booking</p>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Book your consultation
                </h1>
                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                  Choose a time that works for you and share anything the doctor should know.
                </p>
              </div>
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-600 shadow-sm">
                <ShieldCheck className="h-4 w-4 text-brand-600" />
                Secure checkout
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="cv-container max-w-5xl py-7 sm:py-10">
        {success ? (
          /* ================================= */
          /* SUCCESS */
          /* ================================= */

          <div className="cv-card mx-auto max-w-xl p-6 text-center sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
              <CheckCircle2 className="h-9 w-9" />
            </div>

            <h2 className="mt-5 text-2xl font-bold text-slate-900">
              Payment Successful
            </h2>

            <p className="mt-1 text-emerald-700">Appointment Confirmed</p>

            <div className="mt-6 space-y-2 rounded-2xl bg-navy-50 p-5 text-left text-sm text-slate-600">
              <p>
                Doctor:{" "}
                <span className="font-semibold text-slate-900">
                  {success.doctor?.user?.name || success.doctorId}
                </span>
              </p>
              <p>
                Date: {new Date(success.date).toLocaleDateString()}
              </p>
              <p>
                Time:{" "}
                {new Date(success.date).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
              <p>
                Amount:{" "}
                <span className="font-semibold text-slate-900">
                  ₹{success.appointmentFee}
                </span>
              </p>
              <p>
                Appointment ID: {success.id}
              </p>
            </div>

            <Button
              type="button"
              onClick={() => navigate("/appointments")}
              className="mt-6"
            >
              View appointments
            </Button>
          </div>
        ) : (
          <div className="grid items-start gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
            {/* ================================= */}
            {/* DOCTOR SUMMARY */}
            {/* ================================= */}

            <aside className="lg:sticky lg:top-6">
              <div className="cv-card overflow-hidden p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <Video className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                      Booking summary
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-slate-900">
                      Doctor consultation
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Video visit with your doctor
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm">
                  <div className="flex items-center gap-3 text-slate-600">
                    <CalendarDays className="h-4 w-4 shrink-0 text-brand-600" />
                    <span>Select your preferred date and time</span>
                  </div>
                  {hospitalName && (
                    <div className="flex items-start justify-between gap-4 border-t border-slate-100 pt-3">
                      <span className="shrink-0 text-slate-500">Hospital</span>
                      <span className="text-right font-medium text-slate-800">
                        {hospitalName}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="flex items-center gap-2 text-slate-600">
                      <IndianRupee className="h-4 w-4 text-brand-600" />
                      Platform booking fee
                    </span>
                    <span className="font-semibold text-slate-900">₹5</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
                    <span className="text-sm font-semibold text-slate-800">Due now</span>
                    <span className="text-xl font-bold tracking-tight text-slate-900">₹5</span>
                  </div>
                </div>

                <p className="mt-4 flex items-center gap-2 text-xs leading-5 text-slate-500">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-brand-600" />
                  Your payment is securely processed by Razorpay.
                </p>
              </div>
            </aside>

            {/* ================================= */}
            {/* BOOKING FORM */}
            {/* ================================= */}

            <section aria-labelledby="appointment-details-heading">
              <div className="cv-card p-5 sm:p-7">
                <div className="mb-6">
                  <h2 id="appointment-details-heading" className="text-lg font-bold text-slate-900">
                    Appointment details
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Add a date, time, and a short note for your doctor.
                  </p>
                </div>
                {error && (
                  <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* DATE */}

                  <Field
                    label="Appointment date & time"
                    htmlFor="date"
                    hint="Choose a time when you can take the call without interruption."
                  >
                    <Input
                      id="date"
                      type="datetime-local"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </Field>

                  {/* REASON */}

                  <Field label="Reason" htmlFor="reason">
                    <Input
                      id="reason"
                      type="text"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Why are you booking this appointment?"
                    />
                  </Field>

                  {/* NOTES */}

                  <Field label="Additional notes (optional)" htmlFor="notes">
                    <Textarea
                      id="notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any additional information..."
                    />
                  </Field>

                  {/* FEE SUMMARY */}

                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
                    <span className="text-sm font-medium text-slate-600">
                      Total payable now
                    </span>
                    <span className="text-lg font-bold tracking-tight text-slate-900">₹5</span>
                  </div>

                  {/* BUTTON */}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={loading}
                    className="w-full rounded-xl"
                  >
                    <Clock className="h-5 w-5" />

                    {loading ? "Opening secure payment..." : "Continue to payment"}
                  </Button>
                </form>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
