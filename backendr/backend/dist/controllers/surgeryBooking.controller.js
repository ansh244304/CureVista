"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSurgeryBookingStatus = exports.getHospitalSurgeryBookings = exports.cancelSurgeryBooking = exports.getMySurgeryBookings = exports.verifySurgeryBooking = exports.createSurgeryBooking = void 0;
const AppError_1 = require("../utils/AppError");
const hospital_services_1 = require("../services/hospital.services");
const surgeryBooking_services_1 = require("../services/surgeryBooking.services");
const createSurgeryBooking = async (req, res, next) => {
    try {
        if (!req.user?.id) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const result = await (0, surgeryBooking_services_1.createSurgeryBookingService)(req.body, req.user.id);
        return res.status(201).json({
            success: true,
            message: "Surgery booking order created",
            ...result,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.createSurgeryBooking = createSurgeryBooking;
const verifySurgeryBooking = async (req, res, next) => {
    try {
        if (!req.user?.id) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const { orderId, razorpayPaymentId, razorpaySignature } = req.body;
        const booking = await (0, surgeryBooking_services_1.verifySurgeryBookingService)(orderId, razorpayPaymentId, razorpaySignature, req.user.id);
        return res.json({
            success: true,
            message: "Payment successful and surgery booking confirmed",
            booking,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.verifySurgeryBooking = verifySurgeryBooking;
const getMySurgeryBookings = async (req, res, next) => {
    try {
        if (!req.user?.id) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const bookings = await (0, surgeryBooking_services_1.getMySurgeryBookingsService)(req.user.id);
        return res.json({
            success: true,
            count: bookings.length,
            bookings,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getMySurgeryBookings = getMySurgeryBookings;
const cancelSurgeryBooking = async (req, res, next) => {
    try {
        if (!req.user?.id) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const booking = await (0, surgeryBooking_services_1.cancelSurgeryBookingService)(req.params.bookingId, req.user.id);
        return res.json({
            success: true,
            message: "Surgery booking cancelled",
            booking,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.cancelSurgeryBooking = cancelSurgeryBooking;
const getAdminHospitalId = async (userId) => {
    return (0, hospital_services_1.getAssignedHospitalIdService)(userId);
};
const getHospitalSurgeryBookings = async (req, res, next) => {
    try {
        if (!req.user?.id) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const hospitalId = await getAdminHospitalId(req.user.id);
        const bookings = await (0, surgeryBooking_services_1.getHospitalSurgeryBookingsService)(hospitalId);
        return res.json({
            success: true,
            count: bookings.length,
            bookings,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getHospitalSurgeryBookings = getHospitalSurgeryBookings;
const updateSurgeryBookingStatus = async (req, res, next) => {
    try {
        if (!req.user?.id) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const { status } = req.body;
        const allowedStatuses = [
            "PENDING",
            "CONFIRMED",
            "CANCELLED",
            "COMPLETED",
            "FAILED",
        ];
        if (!status || !allowedStatuses.includes(status)) {
            throw new AppError_1.AppError("Invalid surgery booking status", 400);
        }
        const hospitalId = await getAdminHospitalId(req.user.id);
        const booking = await (0, surgeryBooking_services_1.updateSurgeryBookingStatusService)(req.params.bookingId, hospitalId, status);
        return res.json({
            success: true,
            message: "Surgery booking status updated",
            booking,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateSurgeryBookingStatus = updateSurgeryBookingStatus;
