import api from "./axios";

export interface PaymentBookingData {
  doctorId: string;
  date: string;
  reason?: string;
  notes?: string;
}

export const createPaymentOrder = async (data: PaymentBookingData) =>
  (await api.post("/payments/create-order", data)).data;

export const verifyPayment = async (data: {
  orderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}) => (await api.post("/payments/verify", data)).data;
