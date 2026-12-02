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
} from "lucide-react";

import { createPaymentOrder, verifyPayment } from "../../api/paymentApi";

import { PageHeader } from "../../components/ui/SectionHeading";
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
    <div className="cv-fade-in">
      <PageHeader
        eyebrow="Appointment"
        title="Pay & Book Appointment"
        subtitle="Choose your preferred date and provide information for the doctor."
      />

      <div className="cv-container py-10 sm:py-14">
        {success ? (
          /* ================================= */
          /* SUCCESS */
          /* ================================= */

          <div className="cv-card mx-auto max-w-xl text-center">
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
          <div className="grid gap-8 lg:grid-cols-5">
            {/* ================================= */}
            {/* DOCTOR SUMMARY */}
            {/* ================================= */}

            <div className="lg:col-span-2">
              <div className="cv-card">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <UserRound className="h-7 w-7" />
                  </div>

                  <div>
                    <h2 className="font-bold text-slate-900">
                      Doctor Consultation
                    </h2>
                    <p className="text-sm text-slate-500">
                      Video consultation with your doctor
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3 border-t border-slate-100 pt-6 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Doctor ID</span>
                    <span className="font-medium text-slate-700">
                      {doctorId}
                    </span>
                  </div>

                  {hospitalName && (
                    <div className="flex items-center justify-between gap-4">
                      <span className="shrink-0 text-slate-500">Hospital</span>
                      <span className="text-right font-medium text-slate-700">
                        {hospitalName}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Consultation type</span>
                    <span className="font-medium text-slate-700">Video</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-brand-100 bg-brand-50 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                    <IndianRupee className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">
                      CureVista Booking Fee
                    </p>
                    <p className="text-sm text-slate-500">
                      ₹5 platform booking charge
                    </p>
                  </div>
                </div>

                <p className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="h-4 w-4" />
                  Secure payment powered by Razorpay.
                </p>
              </div>
            </div>

            {/* ================================= */}
            {/* BOOKING FORM */}
            {/* ================================= */}

            <div className="lg:col-span-3">
              <div className="cv-card">
                {error && (
                  <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* DATE */}

                  <Field label="Appointment Date & Time" htmlFor="date">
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

                  <Field label="Additional Notes" htmlFor="notes">
                    <Textarea
                      id="notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any additional information..."
                    />
                  </Field>

                  {/* FEE SUMMARY */}

                  <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <span className="text-sm font-medium text-slate-600">
                      Total payable now
                    </span>
                    <span className="text-lg font-bold text-slate-900">₹5</span>
                  </div>

                  {/* BUTTON */}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={loading}
                    className="w-full"
                  >
                    <Clock className="h-5 w-5" />

                    {loading ? "Opening Payment..." : "Pay & Book Appointment"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
