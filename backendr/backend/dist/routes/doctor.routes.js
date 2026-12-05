"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const doctor_controllers_1 = require("../controllers/doctor.controllers");
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const role_middlewares_1 = require("../middlewares/role.middlewares");
const router = (0, express_1.Router)();
/**
 * @swagger
 * tags:
 *   name: Doctors
 *   description: Doctor Management APIs
 */
/**
 * @swagger
 * /doctors:
 *   post:
 *     summary: Create a new doctor
 *     description: Only an Admin can create a doctor.
 *     tags: [Doctors]
 *     responses:
 *       201:
 *         description: Doctor created successfully.
 *       400:
 *         description: Invalid request data.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 */
router.post("/doctors", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN"), doctor_controllers_1.createDoctor);
/**
 * @swagger
 * /doctors:
 *   get:
 *     summary: Get all doctors
 *     description: Returns a list of all doctors.
 *     tags: [Doctors]
 *     responses:
 *       200:
 *         description: List of doctors fetched successfully.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 */
router.get("/doctors", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN", "DOCTOR", "PATIENT", "HOSPITAL_ADMIN"), doctor_controllers_1.getAllDoctors);
/**
 * @swagger
 * /doctors/{id}:
 *   get:
 *     summary: Get doctor by ID
 *     description: Returns details of a doctor by ID.
 *     tags: [Doctors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Doctor ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Doctor fetched successfully.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       404:
 *         description: Doctor not found.
 */
router.get("/doctors/:id", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN", "DOCTOR", "PATIENT", "HOSPITAL_ADMIN"), doctor_controllers_1.getDoctorById);
/**
 * @swagger
 * /doctors/{id}:
 *   put:
 *     summary: Update doctor
 *     description: Only an Admin can update doctor information.
 *     tags: [Doctors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Doctor ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Doctor updated successfully.
 *       400:
 *         description: Invalid request data.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       404:
 *         description: Doctor not found.
 */
router.put("/doctors/:id", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN"), doctor_controllers_1.updateDoctor);
/**
 * @swagger
 * /doctors/{id}:
 *   delete:
 *     summary: Delete doctor
 *     description: Only an Admin can delete a doctor.
 *     tags: [Doctors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Doctor ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Doctor deleted successfully.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       404:
 *         description: Doctor not found.
 */
router.delete("/doctors/:id", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN"), doctor_controllers_1.deleteDoctor);
exports.default = router;
