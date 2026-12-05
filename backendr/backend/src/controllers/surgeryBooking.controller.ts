import { NextFunction, Response } from "express";
import { SurgeryBookingStatus } from "@prisma/client";
import { AuthRequest } from "../middlewares/auth.middlewares";
import { AppError } from "../utils/AppError";
import { getAssignedHospitalIdService } from "../services/hospital.services";
import {
  cancelSurgeryBookingService,
  createSurgeryBookingService,
  getHospitalSurgeryBookingsService,
  getMySurgeryBookingsService,
  updateSurgeryBookingStatusService,
  verifySurgeryBookingService,
} from "../services/surgeryBooking.services";

export const createSurgeryBooking = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const result = await createSurgeryBookingService(req.body, req.user.id);

    return res.status(201).json({
      success: true,
      message: "Surgery booking order created",
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

export const verifySurgeryBooking = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { orderId, razorpayPaymentId, razorpaySignature } = req.body;
    const booking = await verifySurgeryBookingService(
      orderId,
      razorpayPaymentId,
      razorpaySignature,
      req.user.id
    );

    return res.json({
      success: true,
      message: "Payment successful and surgery booking confirmed",
      booking,
    });
  } catch (error) {
    next(error);
  }
};

export const getMySurgeryBookings = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const bookings = await getMySurgeryBookingsService(req.user.id);

    return res.json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    next(error);
  }
};

export const cancelSurgeryBooking = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const booking = await cancelSurgeryBookingService(
      req.params.bookingId,
      req.user.id
    );

    return res.json({
      success: true,
      message: "Surgery booking cancelled",
      booking,
    });
  } catch (error) {
    next(error);
  }
};

const getAdminHospitalId = async (userId: string) => {
  return getAssignedHospitalIdService(userId);
};

export const getHospitalSurgeryBookings = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const hospitalId = await getAdminHospitalId(req.user.id);
    const bookings = await getHospitalSurgeryBookingsService(hospitalId);

    return res.json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    next(error);
  }
};

export const updateSurgeryBookingStatus = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { status } = req.body as { status?: SurgeryBookingStatus };
    const allowedStatuses: SurgeryBookingStatus[] = [
      "PENDING",
      "CONFIRMED",
      "CANCELLED",
      "COMPLETED",
      "FAILED",
    ];

    if (!status || !allowedStatuses.includes(status)) {
      throw new AppError("Invalid surgery booking status", 400);
    }

    const hospitalId = await getAdminHospitalId(req.user.id);

    const booking = await updateSurgeryBookingStatusService(
      req.params.bookingId,
      hospitalId,
      status
    );

    return res.json({
      success: true,
      message: "Surgery booking status updated",
      booking,
    });
  } catch (error) {
    next(error);
  }
};

