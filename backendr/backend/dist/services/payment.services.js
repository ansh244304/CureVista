"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.markPaymentFromWebhook = exports.verifyPaymentService = exports.createPaymentOrderService = void 0;
const crypto_1 = __importDefault(require("crypto"));
const razorpay_1 = __importDefault(require("razorpay"));
const Prisma_1 = require("../config/Prisma");
const appointment_services_1 = require("./appointment.services");
const razorpay = new razorpay_1.default({
    key_id: process.env.RAZORPAY_KEY_ID || "",
    key_secret: process.env.RAZORPAY_KEY_SECRET || "",
});
const createPaymentOrderService = async (data, userId) => {
    const doctor = await Prisma_1.prisma.doctor.findUnique({ where: { id: data.doctorId } });
    if (!doctor)
        throw new Error("Doctor not found");
    const date = new Date(data.date);
    if (Number.isNaN(date.getTime()))
        throw new Error("Invalid appointment date");
    const amount = Math.round(doctor.consultationFee * 100);
    const order = await razorpay.orders.create({
        amount,
        currency: "INR",
        receipt: `cv_${userId.slice(0, 8)}_${Date.now()}`,
        notes: { doctorId: data.doctorId, userId },
    });
    const payment = await Prisma_1.prisma.payment.create({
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
exports.createPaymentOrderService = createPaymentOrderService;
const isValidSignature = (orderId, paymentId, signature) => crypto_1.default
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
    .update(`${orderId}|${paymentId}`)
    .digest("hex") === signature;
const verifyPaymentService = async (orderId, razorpayPaymentId, razorpaySignature, userId) => {
    const payment = await Prisma_1.prisma.payment.findUnique({ where: { orderId } });
    if (!payment)
        throw new Error("Payment order not found");
    if (payment.userId !== userId)
        throw new Error("Payment does not belong to the logged-in patient");
    if (payment.status === "SUCCESS" && payment.appointmentId) {
        return Prisma_1.prisma.appointment.findUnique({ where: { id: payment.appointmentId }, include: { doctor: { include: { user: { select: { name: true } } } } } });
    }
    if (!isValidSignature(orderId, razorpayPaymentId, razorpaySignature)) {
        await Prisma_1.prisma.payment.update({ where: { id: payment.id }, data: { status: "FAILED" } });
        throw new Error("Invalid payment signature");
    }
    return Prisma_1.prisma.$transaction(async (tx) => {
        const claimed = await tx.payment.updateMany({
            where: { id: payment.id, status: "PENDING" },
            data: { status: "SUCCESS", razorpayPaymentId, signature: razorpaySignature },
        });
        if (claimed.count === 0) {
            const existing = await tx.payment.findUnique({ where: { id: payment.id } });
            if (existing?.appointmentId)
                return tx.appointment.findUnique({ where: { id: existing.appointmentId }, include: { doctor: { include: { user: { select: { name: true } } } } } });
        }
        const appointment = await (0, appointment_services_1.createAppointmentService)({
            userId: payment.userId,
            doctorId: payment.doctorId,
            date: payment.date.toISOString(),
            reason: payment.reason,
            notes: payment.notes,
            status: "CONFIRMED",
        }, tx);
        await tx.payment.update({
            where: { id: payment.id },
            data: { appointmentId: appointment.id },
        });
        return tx.appointment.findUnique({ where: { id: appointment.id }, include: { doctor: { include: { user: { select: { name: true } } } } } });
    }, { isolationLevel: "Serializable" });
};
exports.verifyPaymentService = verifyPaymentService;
const markPaymentFromWebhook = async (orderId, paymentId) => {
    const payment = await Prisma_1.prisma.payment.findUnique({ where: { orderId } });
    if (!payment || payment.status === "SUCCESS")
        return;
    await (0, exports.verifyPaymentService)(orderId, paymentId, crypto_1.default
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
        .update(`${orderId}|${paymentId}`)
        .digest("hex"), payment.userId);
};
exports.markPaymentFromWebhook = markPaymentFromWebhook;
