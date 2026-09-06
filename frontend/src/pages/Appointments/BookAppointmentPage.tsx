// src/pages/Appointments/BookAppointmentPage.tsx

import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  Calendar,
  Clock,
  IndianRupee,
} from "lucide-react";

import {
  createPaymentOrder,
  verifyPayment,
} from "../../api/paymentApi";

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

  const handleSubmit = async (
    event: FormEvent
  ) => {
    event.preventDefault();

    if (!doctorId) {
      setError("Doctor is missing.");
      return;
    }

    if (!date) {
      setError(
        "Please select appointment date and time."
      );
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

      const isoDate =
        new Date(date).toISOString();

      console.log(
        "Appointment request:",
        {
          doctorId,
          date: isoDate,
          reason,
          notes,
        }
      );


      const order = await createPaymentOrder({
        doctorId,
        date: isoDate,
        reason:
          reason.trim() || undefined,
        notes:
          notes.trim() || undefined,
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

      console.error(
        "Appointment error:",
        err
      );

      console.log(
        "STATUS:",
        responseError.response?.status
      );

      console.log(
        "BACKEND RESPONSE:",
        responseError.response?.data
      );


      setError(
        responseError.response?.data?.message ||
        "Unable to book appointment."
      );


    } finally {

      setLoading(false);

    }
  };


  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">

      <div className="mx-auto max-w-2xl">

        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">


          {/* ================================= */}
          {/* HEADER */}
          {/* ================================= */}

          <p className="font-semibold text-teal-600">
            APPOINTMENT
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Pay & Book Appointment
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            Choose your preferred date and provide
            information for the doctor.
          </p>


          {/* ================================= */}
          {/* ERROR */}
          {/* ================================= */}

          {error && (
            <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}


          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-6"
          >


            {/* ================================= */}
            {/* DATE */}
            {/* ================================= */}

            <div>

              <label
                htmlFor="date"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Appointment Date & Time
              </label>

              <div className="relative">

                <Calendar
                  className="
                    absolute
                    left-3
                    top-1/2
                    h-5
                    w-5
                    -translate-y-1/2
                    text-teal-600
                  "
                />

                <input
                  id="date"
                  type="datetime-local"
                  required
                  value={date}
                  onChange={(e) =>
                    setDate(e.target.value)
                  }
                  className="
                    w-full
                    rounded-xl
                    border
                    border-slate-200
                    bg-slate-50
                    py-3
                    pl-11
                    pr-4
                    outline-none
                    focus:border-teal-500
                    focus:ring-2
                    focus:ring-teal-500/20
                  "
                />

              </div>

            </div>


            {/* ================================= */}
            {/* REASON */}
            {/* ================================= */}

            <div>

              <label
                htmlFor="reason"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Reason
              </label>

              <input
                id="reason"
                type="text"
                value={reason}
                onChange={(e) =>
                  setReason(e.target.value)
                }
                placeholder="Why are you booking this appointment?"
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  px-4
                  py-3
                  outline-none
                  focus:border-teal-500
                  focus:ring-2
                  focus:ring-teal-500/20
                "
              />

            </div>


            {/* ================================= */}
            {/* NOTES */}
            {/* ================================= */}

            <div>

              <label
                htmlFor="notes"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Additional Notes
              </label>

              <textarea
                id="notes"
                rows={4}
                value={notes}
                onChange={(e) =>
                  setNotes(e.target.value)
                }
                placeholder="Any additional information..."
                className="
                  w-full
                  resize-none
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  px-4
                  py-3
                  outline-none
                  focus:border-teal-500
                  focus:ring-2
                  focus:ring-teal-500/20
                "
              />

            </div>


            {/* ================================= */}
            {/* CUREVISTA FEE - DISPLAY ONLY */}
            {/* ================================= */}

            <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5">

              <div className="flex items-center gap-3">

                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-teal-100
                    text-teal-600
                  "
                >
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

              <p className="mt-3 text-xs text-slate-400">Secure payment powered by Razorpay.</p>

            </div>


            {/* ================================= */}
            {/* BUTTON */}
            {/* ================================= */}

            <button
              type="submit"
              disabled={loading}
              className="
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-teal-600
                py-4
                font-semibold
                text-white
                transition
                hover:bg-teal-700
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >

              <Clock className="h-5 w-5" />

              {loading
                ? "Opening Payment..."
                : "Pay & Book Appointment"}

            </button>

          </form>
          {success && (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-800">
              <p className="font-bold">✓ Payment Successful</p>
              <p>✓ Appointment Confirmed</p>
              <div className="mt-3 space-y-1 text-sm">
                <p>Doctor: {success.doctor?.user?.name || success.doctorId}</p>
                <p>Date: {new Date(success.date).toLocaleDateString()}</p>
                <p>Time: {new Date(success.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
                <p>Amount: ₹{success.appointmentFee}</p>
                <p>Appointment ID: {success.id}</p>
              </div>
              <button type="button" onClick={() => navigate("/appointments")} className="mt-4 font-semibold underline">View appointments</button>
            </div>
          )}

        </div>

      </div>

    </main>
  );
}