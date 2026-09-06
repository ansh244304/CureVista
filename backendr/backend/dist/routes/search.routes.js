"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const search_controllers_1 = require("../controllers/search.controllers");
const router = (0, express_1.Router)();
/**
 * @swagger
 * tags:
 *   name: Search
 *   description: Search and Filter APIs
 */
/**
 * @swagger
 * /search/hospitals:
 *   get:
 *     summary: Search hospitals by city
 *     description: Returns all hospitals available in a specified city.
 *     tags: [Search]
 *     parameters:
 *       - in: query
 *         name: city
 *         required: true
 *         schema:
 *           type: string
 *         example: Delhi
 *     responses:
 *       200:
 *         description: Hospitals fetched successfully.
 *       400:
 *         description: Invalid city.
 */
router.get("/search/hospitals", search_controllers_1.searchHospitalByCity);
/**
 * @swagger
 * /search/doctors:
 *   get:
 *     summary: Search doctors by specialization
 *     description: Returns doctors matching the given specialization.
 *     tags: [Search]
 *     parameters:
 *       - in: query
 *         name: specialization
 *         required: true
 *         schema:
 *           type: string
 *         example: Cardiologist
 *     responses:
 *       200:
 *         description: Doctors fetched successfully.
 *       400:
 *         description: Invalid specialization.
 */
router.get("/search/doctors", search_controllers_1.searchDoctorBySpecialization);
/**
 * @swagger
 * /hospitals/{id}/doctors:
 *   get:
 *     summary: Get doctors by hospital
 *     description: Returns all doctors working in a specific hospital.
 *     tags: [Search]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Hospital ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Doctors fetched successfully.
 *       404:
 *         description: Hospital not found.
 */
router.get("/hospitals/:id/doctors", search_controllers_1.getDoctorsByHospital);
/**
 * @swagger
 * /users/{id}/appointments:
 *   get:
 *     summary: Get appointments by user
 *     description: Returns all appointments booked by a specific user.
 *     tags: [Search]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: User ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Appointments fetched successfully.
 *       404:
 *         description: User not found.
 */
router.get("/users/:id/appointments", search_controllers_1.getAppointmentsByUser);
/**
 * @swagger
 * /doctors/{id}/appointments:
 *   get:
 *     summary: Get appointments by doctor
 *     description: Returns all appointments assigned to a doctor.
 *     tags: [Search]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Doctor ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Appointments fetched successfully.
 *       404:
 *         description: Doctor not found.
 */
router.get("/doctors/:id/appointments", search_controllers_1.getAppointmentsByDoctor);
/**
 * @swagger
 * /appointments/status/{status}:
 *   get:
 *     summary: Get appointments by status
 *     description: Returns appointments filtered by status.
 *     tags: [Search]
 *     parameters:
 *       - in: path
 *         name: status
 *         required: true
 *         description: Appointment Status
 *         schema:
 *           type: string
 *           enum:
 *             - PENDING
 *             - CONFIRMED
 *             - COMPLETED
 *             - CANCELLED
 *         example: CONFIRMED
 *     responses:
 *       200:
 *         description: Appointments fetched successfully.
 *       404:
 *         description: No appointments found.
 */
router.get("/appointments/status/:status", search_controllers_1.getAppointmentsByStatus);
exports.default = router;
