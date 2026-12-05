"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelSurgeryBookingService = exports.updateSurgeryBookingStatusService = exports.getHospitalSurgeryBookingsService = exports.getMySurgeryBookingsService = exports.verifySurgeryBookingService = exports.createSurgeryBookingService = void 0;
const crypto_1 = __importDefault(require("crypto"));
const razorpay_1 = __importDefault(require("razorpay"));
const Prisma_1 = require("../config/Prisma");
const AppError_1 = require("../utils/AppError");
const razorpay = new razorpay_1.default({
    key_id: process.env.RAZORPAY_KEY_ID || "",
    key_secret: process.env.RAZORPAY_KEY_SECRET || "",
});
const bookingInclude = {
    surgery: { select: { id: true, name: true, category: true, description: true } },
    hospital: { select: { id: true, name: true, city: true, address: true } },
};
const isValidSignature = (orderId, paymentId, signature) => crypto_1.default
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
    .update(`${orderId}|${paymentId}`)
    .digest("hex") === signature;
const createSurgeryBookingService = async (data, userId) => {
    const { surgeryId, hospitalId, notes } = data;
    if (!surgeryId || !hospitalId) {
        throw new AppError_1.AppError("Surgery and hospital are required", 400);
    }
    const surgery = await Prisma_1.prisma.surgery.findUnique({ where: { id: surgeryId } });
    if (!surgery)
        throw new AppError_1.AppError("Surgery not found", 404);
    const listing = await Prisma_1.prisma.hospitalSurgery.findUnique({
        where: { surgeryId_hospitalId: { surgeryId, hospitalId } },
    });
    if (!listing) {
        throw new AppError_1.AppError("This hospital does not offer the selected surgery", 404);
    }
    const date = new Date(data.date);
    if (!data.date || Number.isNaN(date.getTime())) {
        throw new AppError_1.AppError("Invalid surgery date", 400);
    }
    if (date.getTime() < Date.now()) {
        throw new AppError_1.AppError("Surgery date cannot be in the past", 400);
    }
    const order = await razorpay.orders.create({
        amount: Math.round(listing.price * 100),
        currency: "INR",
        receipt: `cv_surg_${userId.slice(0, 8)}_${Date.now()}`,
        notes: { surgeryId, hospitalId, userId },
    });
    const booking = await Prisma_1.prisma.surgeryBooking.create({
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
exports.createSurgeryBookingService = createSurgeryBookingService;
const verifySurgeryBookingService = async (orderId, razorpayPaymentId, razorpaySignature, userId) => {
    if (!orderId || !razorpayPaymentId || !razorpaySignature) {
        throw new AppError_1.AppError("Payment details are required", 400);
    }
    const booking = await Prisma_1.prisma.surgeryBooking.findUnique({ where: { orderId } });
    if (!booking)
        throw new AppError_1.AppError("Surgery booking not found", 404);
    if (booking.userId !== userId) {
        throw new AppError_1.AppError("This booking does not belong to the logged-in patient", 403);
    }
    if (booking.status === "CONFIRMED") {
        return Prisma_1.prisma.surgeryBooking.findUnique({
            where: { id: booking.id },
            include: bookingInclude,
        });
    }
    if (!isValidSignature(orderId, razorpayPaymentId, razorpaySignature)) {
        await Prisma_1.prisma.surgeryBooking.update({
            where: { id: booking.id },
            data: { status: "FAILED" },
        });
        throw new AppError_1.AppError("Invalid payment signature", 400);
    }
    return Prisma_1.prisma.$transaction(async (tx) => {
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
            if (existing?.status === "CONFIRMED")
                return existing;
            throw new AppError_1.AppError("Surgery booking could not be confirmed", 409);
        }
        return tx.surgeryBooking.findUnique({
            where: { id: booking.id },
            include: bookingInclude,
        });
    }, { isolationLevel: "Serializable" });
};
exports.verifySurgeryBookingService = verifySurgeryBookingService;
const getMySurgeryBookingsService = async (userId) => {
    return Prisma_1.prisma.surgeryBooking.findMany({
        where: { userId },
        include: bookingInclude,
        orderBy: { date: "desc" },
    });
};
exports.getMySurgeryBookingsService = getMySurgeryBookingsService;
const getHospitalSurgeryBookingsService = async (hospitalId) => {
    return Prisma_1.prisma.surgeryBooking.findMany({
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
exports.getHospitalSurgeryBookingsService = getHospitalSurgeryBookingsService;
const updateSurgeryBookingStatusService = async (bookingId, hospitalId, status) => {
    const booking = await Prisma_1.prisma.surgeryBooking.findUnique({
        where: { id: bookingId },
    });
    if (!booking)
        throw new AppError_1.AppError("Surgery booking not found", 404);
    if (booking.hospitalId !== hospitalId) {
        throw new AppError_1.AppError("This booking does not belong to your hospital", 403);
    }
    return Prisma_1.prisma.surgeryBooking.update({
        where: { id: booking.id },
        data: { status },
        include: bookingInclude,
    });
};
exports.updateSurgeryBookingStatusService = updateSurgeryBookingStatusService;
const cancelSurgeryBookingService = async (bookingId, userId) => {
    const booking = await Prisma_1.prisma.surgeryBooking.findUnique({
        where: { id: bookingId },
    });
    if (!booking)
        throw new AppError_1.AppError("Surgery booking not found", 404);
    if (booking.userId !== userId) {
        throw new AppError_1.AppError("This booking does not belong to the logged-in patient", 403);
    }
    if (booking.status !== "PENDING" && booking.status !== "CONFIRMED") {
        throw new AppError_1.AppError("This surgery booking can no longer be cancelled", 400);
    }
    return Prisma_1.prisma.surgeryBooking.update({
        where: { id: booking.id },
        data: { status: "CANCELLED" },
        include: bookingInclude,
    });
};
exports.cancelSurgeryBookingService = cancelSurgeryBookingService;
