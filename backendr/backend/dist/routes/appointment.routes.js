"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const appointment_controllers_1 = require("../controllers/appointment.controllers");
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const role_middlewares_1 = require("../middlewares/role.middlewares");
const router = (0, express_1.Router)();
// ==========================================
// AUTHENTICATION
// ==========================================
router.use(auth_middlewares_1.authMiddleware);
// ==========================================
// CREATE APPOINTMENT
// PATIENT
// ==========================================
router.post("/appointments", (0, role_middlewares_1.authorize)("PATIENT"), appointment_controllers_1.createAppointment);
// ==========================================
// PATIENT'S OWN APPOINTMENTS
// ==========================================
router.get("/appointments/my", (0, role_middlewares_1.authorize)("PATIENT"), appointment_controllers_1.getMyAppointments);
// ==========================================
// DOCTOR'S APPOINTMENTS
// IMPORTANT: MUST BE BEFORE /:id
// ==========================================
router.get("/appointments/doctor", (0, role_middlewares_1.authorize)("DOCTOR"), appointment_controllers_1.getDoctorAppointments);
// ==========================================
// HOSPITAL APPOINTMENTS
// IMPORTANT: MUST BE BEFORE /:id
// ==========================================
router.get("/appointments/hospital", (0, role_middlewares_1.authorize)("HOSPITAL_ADMIN"), appointment_controllers_1.getHospitalAppointments);
// ==========================================
// ALL APPOINTMENTS
// ADMIN + DOCTOR
// ==========================================
router.get("/appointments", (0, role_middlewares_1.authorize)("ADMIN", "DOCTOR"), appointment_controllers_1.getAllAppointments);
// ==========================================
// GET ONE APPOINTMENT
// ==========================================
router.get("/appointments/:id", appointment_controllers_1.getAppointmentById);
// ==========================================
// UPDATE
// ==========================================
router.put("/appointments/:id", appointment_controllers_1.updateAppointment);
// ==========================================
// UPDATE QUEUE
// DOCTOR
// ==========================================
router.patch("/appointments/:id/queue", (0, role_middlewares_1.authorize)("DOCTOR"), appointment_controllers_1.updateAppointmentQueue);
// ==========================================
// DELETE
// ==========================================
router.delete("/appointments/:id", appointment_controllers_1.deleteAppointment);
exports.default = router;
