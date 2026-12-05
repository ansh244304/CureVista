import { Router } from "express";

import {
  getAllSurgeries,
  getSurgeryById,
  compareSurgery,
} from "../controllers/surgery.controller";

import {
  cancelSurgeryBooking,
  createSurgeryBooking,
  getHospitalSurgeryBookings,
  getMySurgeryBookings,
  updateSurgeryBookingStatus,
  verifySurgeryBooking,
} from "../controllers/surgeryBooking.controller";

import { authMiddleware } from "../middlewares/auth.middlewares";
import { authorize } from "../middlewares/role.middlewares";

const router = Router();

router.post(
  "/surgeries/book",
  authMiddleware,
  createSurgeryBooking
);

router.post(
  "/surgeries/book/verify",
  authMiddleware,
  verifySurgeryBooking
);

router.get(
  "/surgeries/bookings/my",
  authMiddleware,
  getMySurgeryBookings
);

router.patch(
  "/surgeries/bookings/:bookingId/cancel",
  authMiddleware,
  cancelSurgeryBooking
);

router.get(
  "/surgeries/bookings/hospital",
  authMiddleware,
  authorize("HOSPITAL_ADMIN"),
  getHospitalSurgeryBookings
);

router.patch(
  "/surgeries/bookings/:bookingId/status",
  authMiddleware,
  authorize("HOSPITAL_ADMIN"),
  updateSurgeryBookingStatus
);

router.get(
  "/surgeries",
  authMiddleware,
  getAllSurgeries
);

router.get(
  "/surgeries/:id",
  authMiddleware,
  getSurgeryById
);

router.get(
  "/surgeries/:id/compare",
  authMiddleware,
  compareSurgery
);

export default router;