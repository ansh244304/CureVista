import api from "./axios";

export interface SurgeryBookingData {
  surgeryId: string;
  hospitalId: string;
  date: string;
  notes?: string;
}

export interface SurgeryBooking {
  id: string;
  orderId: string;
  amount: number;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED" | "FAILED";
  date: string;
  notes?: string | null;
  surgery: {
    id: string;
    name: string;
    category: string;
    description?: string | null;
  };
  hospital: {
    id: string;
    name: string;
    city: string;
    address: string;
  };
  user?: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
  };
}

export const createSurgeryBookingOrder = async (data: SurgeryBookingData) =>
  (await api.post("/surgeries/book", data)).data;

export const verifySurgeryBooking = async (data: {
  orderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}) => (await api.post("/surgeries/book/verify", data)).data;

export const getMySurgeryBookings = async () => {
  const response = await api.get("/surgeries/bookings/my");
  return response.data;
};

export const cancelSurgeryBooking = async (bookingId: string) =>
  (await api.patch(`/surgeries/bookings/${bookingId}/cancel`)).data;

export const getHospitalSurgeryBookings = async () =>
  (await api.get("/surgeries/bookings/hospital")).data;

export const updateSurgeryBookingStatus = async (
  bookingId: string,
  status: SurgeryBooking["status"],
) => (await api.patch(`/surgeries/bookings/${bookingId}/status`, { status })).data;
