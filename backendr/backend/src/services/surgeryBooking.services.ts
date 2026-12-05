import crypto from "crypto";
import Razorpay from "razorpay";
import { SurgeryBookingStatus } from "@prisma/client";
import { prisma } from "../config/Prisma";
import { AppError } from "../utils/AppError";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "",
});

export interface SurgeryBookingData {
  surgeryId: string;
  hospitalId: string;
  date: string;
  notes?: string;
}

const bookingInclude = {
  surgery: { select: { id: true, name: true, category: true, description: true } },
  hospital: { select: { id: true, name: true, city: true, address: true } },
};

const isValidSignature = (orderId: string, paymentId: string, signature: string) =>
  crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
    .update(`${orderId}|${paymentId}`)
    .digest("hex") === signature;

export const createSurgeryBookingService = async (
  data: SurgeryBookingData,
  userId: string
) => {
  const { surgeryId, hospitalId, notes } = data;

  if (!surgeryId || !hospitalId) {
    throw new AppError("Surgery and hospital are required", 400);
  }

  const surgery = await prisma.surgery.findUnique({ where: { id: surgeryId } });
  if (!surgery) throw new AppError("Surgery not found", 404);

  const listing = await prisma.hospitalSurgery.findUnique({
    where: { surgeryId_hospitalId: { surgeryId, hospitalId } },
  });
  if (!listing) {
    throw new AppError("This hospital does not offer the selected surgery", 404);
  }

  const date = new Date(data.date);
  if (!data.date || Number.isNaN(date.getTime())) {
    throw new AppError("Invalid surgery date", 400);
  }
  if (date.getTime() < Date.now()) {
    throw new AppError("Surgery date cannot be in the past", 400);
  }

  const order = await razorpay.orders.create({
    amount: Math.round(listing.price * 100),
    currency: "INR",
    receipt: `cv_surg_${userId.slice(0, 8)}_${Date.now()}`,
    notes: { surgeryId, hospitalId, userId },
  });

  const booking = await prisma.surgeryBooking.create({
    data: {
      orderId: order.id,
      amount: listing.price,
      userId,
      surgeryId,
      hospitalId,
      date,
      notes,
    },
    include: bookingInclude,
  });

  return {
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    bookingId: booking.id,
    booking,
  };
};

export const verifySurgeryBookingService = async (
  orderId: string,
  razorpayPaymentId: string,
  razorpaySignature: string,
  userId: string
) => {
  if (!orderId || !razorpayPaymentId || !razorpaySignature) {
    throw new AppError("Payment details are required", 400);
  }

  const booking = await prisma.surgeryBooking.findUnique({ where: { orderId } });
  if (!booking) throw new AppError("Surgery booking not found", 404);
  if (booking.userId !== userId) {
    throw new AppError("This booking does not belong to the logged-in patient", 403);
  }

  if (booking.status === "CONFIRMED") {
    return prisma.surgeryBooking.findUnique({
      where: { id: booking.id },
      include: bookingInclude,
    });
  }

  if (!isValidSignature(orderId, razorpayPaymentId, razorpaySignature)) {
    await prisma.surgeryBooking.update({
      where: { id: booking.id },
      data: { status: "FAILED" },
    });
    throw new AppError("Invalid payment signature", 400);
  }

  return prisma.$transaction(
    async (tx) => {
      const claimed = await tx.surgeryBooking.updateMany({
        where: { id: booking.id, status: "PENDING" },
        data: {
          status: "CONFIRMED",
          razorpayPaymentId,
          signature: razorpaySignature,
        },
      });

      if (claimed.count === 0) {
        const existing = await tx.surgeryBooking.findUnique({
          where: { id: booking.id },
          include: bookingInclude,
        });
        if (existing?.status === "CONFIRMED") return existing;
        throw new AppError("Surgery booking could not be confirmed", 409);
      }

      return tx.surgeryBooking.findUnique({
        where: { id: booking.id },
        include: bookingInclude,
      });
    },
    { isolationLevel: "Serializable" }
  );
};

export const getMySurgeryBookingsService = async (userId: string) => {
  return prisma.surgeryBooking.findMany({
    where: { userId },
    include: bookingInclude,
    orderBy: { date: "desc" },
  });
};

export const getHospitalSurgeryBookingsService = async (hospitalId: string) => {
  return prisma.surgeryBooking.findMany({
    where: { hospitalId },
    include: {
      ...bookingInclude,
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
        },
      },
    },
    orderBy: { date: "desc" },
  });
};

export const updateSurgeryBookingStatusService = async (
  bookingId: string,
  hospitalId: string,
  status: SurgeryBookingStatus
) => {
  const booking = await prisma.surgeryBooking.findUnique({
    where: { id: bookingId },
  });

  if (!booking) throw new AppError("Surgery booking not found", 404);
  if (booking.hospitalId !== hospitalId) {
    throw new AppError("This booking does not belong to your hospital", 403);
  }

  return prisma.surgeryBooking.update({
    where: { id: booking.id },
    data: { status },
    include: bookingInclude,
  });
};

export const cancelSurgeryBookingService = async (
  bookingId: string,
  userId: string
) => {

  const booking = await prisma.surgeryBooking.findUnique({
    where: { id: bookingId },
  });

  if (!booking) throw new AppError("Surgery booking not found", 404);
  if (booking.userId !== userId) {
    throw new AppError("This booking does not belong to the logged-in patient", 403);
  }
  if (booking.status !== "PENDING" && booking.status !== "CONFIRMED") {
    throw new AppError("This surgery booking can no longer be cancelled", 400);
  }

  return prisma.surgeryBooking.update({
    where: { id: booking.id },
    data: { status: "CANCELLED" },
    include: bookingInclude,
  });
};
