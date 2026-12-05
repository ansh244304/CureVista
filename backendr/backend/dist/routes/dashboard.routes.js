"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const dashboard_controllers_1 = require("../controllers/dashboard.controllers");
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const role_middlewares_1 = require("../middlewares/role.middlewares");
const router = (0, express_1.Router)();
/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Dashboard APIs
 */
/**
 * @swagger
 * /dashboard/admin:
 *   get:
 *     summary: Get Admin Dashboard
 *     description: Returns statistics and dashboard data for administrators.
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Admin dashboard fetched successfully.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 */
router.get("/dashboard/admin", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN"), dashboard_controllers_1.getAdminDashboard);
router.get("/dashboard/hospital", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("HOSPITAL_ADMIN"), dashboard_controllers_1.getHospitalDashboard);
router.get("/dashboard/doctor", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("DOCTOR"), dashboard_controllers_1.getDoctorDashboardSelf);
router.get("/dashboard/patient", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("PATIENT"), dashboard_controllers_1.getPatientDashboardSelf);
/**
 * @swagger
 * /dashboard/doctor/{doctorId}:
 *   get:
 *     summary: Get Doctor Dashboard
 *     description: Returns dashboard data for a specific doctor.
 *     tags: [Dashboard]
 *     parameters:
 *       - in: path
 *         name: doctorId
 *         required: true
 *         schema:
 *           type: string
 *         description: Doctor ID
 *     responses:
 *       200:
 *         description: Doctor dashboard fetched successfully.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       404:
 *         description: Doctor not found.
 */
router.get("/dashboard/doctor/:doctorId", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("DOCTOR"), dashboard_controllers_1.getDoctorDashboard);
/**
 * @swagger
 * /dashboard/patient/{userId}:
 *   get:
 *     summary: Get Patient Dashboard
 *     description: Returns dashboard data for a specific patient.
 *     tags: [Dashboard]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: Patient User ID
 *     responses:
 *       200:
 *         description: Patient dashboard fetched successfully.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       404:
 *         description: Patient not found.
 */
router.get("/dashboard/patient/:userId", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("PATIENT"), dashboard_controllers_1.getPatientDashboard);
exports.default = router;
