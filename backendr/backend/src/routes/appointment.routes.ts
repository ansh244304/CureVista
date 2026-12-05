import { Router } from "express";

import {
  createAppointment,
  getAllAppointments,
  getMyAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
  getDoctorAppointments,
  getHospitalAppointments,
  updateAppointmentQueue,
} from "../controllers/appointment.controllers";

import { authMiddleware } from "../middlewares/auth.middlewares";
import { authorize } from "../middlewares/role.middlewares";

const router = Router();

// ==========================================
// AUTHENTICATION
// ==========================================

router.use(authMiddleware);


// ==========================================
// CREATE APPOINTMENT
// PATIENT
// ==========================================

router.post(
  "/appointments",
  authorize("PATIENT"),
  createAppointment
);


// ==========================================
// PATIENT'S OWN APPOINTMENTS
// ==========================================

router.get(
  "/appointments/my",
  authorize("PATIENT"),
  getMyAppointments
);


// ==========================================
// DOCTOR'S APPOINTMENTS
// IMPORTANT: MUST BE BEFORE /:id
// ==========================================

router.get(
  "/appointments/doctor",
  authorize("DOCTOR"),
  getDoctorAppointments
);


// ==========================================
// HOSPITAL APPOINTMENTS
// IMPORTANT: MUST BE BEFORE /:id
// ==========================================

router.get(
  "/appointments/hospital",
  authorize("HOSPITAL_ADMIN"),
  getHospitalAppointments
);


// ==========================================
// ALL APPOINTMENTS
// ADMIN + DOCTOR
// ==========================================

router.get(
  "/appointments",
  authorize("ADMIN", "DOCTOR"),
  getAllAppointments
);


// ==========================================
// GET ONE APPOINTMENT
// ==========================================

router.get(
  "/appointments/:id",
  getAppointmentById
);


// ==========================================
// UPDATE
// ==========================================

router.put(
  "/appointments/:id",
  updateAppointment
);


// ==========================================
// UPDATE QUEUE
// DOCTOR
// ==========================================

router.patch(
  "/appointments/:id/queue",
  authorize("DOCTOR"),
  updateAppointmentQueue
);


// ==========================================
// DELETE
// ==========================================

router.delete(
  "/appointments/:id",
  deleteAppointment
);

export default router;