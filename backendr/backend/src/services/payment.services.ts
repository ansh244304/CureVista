import crypto from "crypto";
import Razorpay from "razorpay";
import { prisma } from "../config/Prisma";
import { createAppointmentService } from "./appointment.services";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "",
});

export interface PaymentBookingData {
  doctorId: string;
  date: string;
  reason?: string;
  notes?: string;
}

export const createPaymentOrderService = async (
  data: PaymentBookingData,
  userId: string
) => {
  const doctor = await prisma.doctor.findUnique({ where: { id: data.doctorId } });
  if (!doctor) throw new Error("Doctor not found");

  const date = new Date(data.date);
  if (Number.isNaN(date.getTime())) throw new Error("Invalid appointment date");

  const amount = Math.round(doctor.consultationFee * 100);
  const order = await razorpay.orders.create({
    amount,
    currency: "INR",
    receipt: `cv_${userId.slice(0, 8)}_${Date.now()}`,
    notes: { doctorId: data.doctorId, userId },
  });

  const payment = await prisma.payment.create({
    data: {
      orderId: order.id,
      amount: doctor.consultationFee,
      doctorId: data.doctorId,
      userId,
      date,
      reason: data.reason,
      notes: data.notes,
    },
  });

  return { orderId: order.id, amount: order.amount, currency: order.currency, paymentId: payment.id };
};

const isValidSignature = (orderId: string, paymentId: string, signature: string) =>
  crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
    .update(`${orderId}|${paymentId}`)
    .digest("hex") === signature;

export const verifyPaymentService = async (
  orderId: string,
  razorpayPaymentId: string,
  razorpaySignature: string,
  userId: string
) => {
  const payment = await prisma.payment.findUnique({ where: { orderId } });
  if (!payment) throw new Error("Payment order not found");
  if (payment.userId !== userId) throw new Error("Payment does not belong to the logged-in patient");
  if (payment.status === "SUCCESS" && payment.appointmentId) {
    return prisma.appointment.findUnique({ where: { id: payment.appointmentId }, include: { doctor: { include: { user: { select: { name: true } } } } } });
  }
  if (!isValidSignature(orderId, razorpayPaymentId, razorpaySignature)) {
    await prisma.payment.update({ where: { id: payment.id }, data: { status: "FAILED" } });
    throw new Error("Invalid payment signature");
  }

  return prisma.$transaction(async (tx) => {
    const claimed = await tx.payment.updateMany({
      where: { id: payment.id, status: "PENDING" },
      data: { status: "SUCCESS", razorpayPaymentId, signature: razorpaySignature },
    });
    if (claimed.count === 0) {
      const existing = await tx.payment.findUnique({ where: { id: payment.id } });
      if (existing?.appointmentId) return tx.appointment.findUnique({ where: { id: existing.appointmentId }, include: { doctor: { include: { user: { select: { name: true } } } } } });
    }

    const appointment = await createAppointmentService(
      {
        userId: payment.userId,
        doctorId: payment.doctorId,
        date: payment.date.toISOString(),
        reason: payment.reason,
        notes: payment.notes,
        status: "CONFIRMED",
      },
      tx
    );
    await tx.payment.update({
      where: { id: payment.id },
      data: { appointmentId: appointment.id },
    });
    return tx.appointment.findUnique({ where: { id: appointment.id }, include: { doctor: { include: { user: { select: { name: true } } } } } });
  }, { isolationLevel: "Serializable" });
};

export const markPaymentFromWebhook = async (orderId: string, paymentId: string) => {
  const payment = await prisma.payment.findUnique({ where: { orderId } });
  if (!payment || payment.status === "SUCCESS") return;
  await verifyPaymentService(orderId, paymentId, crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
    .update(`${orderId}|${paymentId}`)
    .digest("hex"), payment.userId);
};
