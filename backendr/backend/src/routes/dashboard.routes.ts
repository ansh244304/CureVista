import { Router } from "express";

import {
    getAdminDashboard,
    getDoctorDashboard,
    getDoctorDashboardSelf,
    getHospitalDashboard,
    getPatientDashboard,
    getPatientDashboardSelf,
} from "../controllers/dashboard.controllers";

import { authMiddleware } from "../middlewares/auth.middlewares";
import { authorize } from "../middlewares/role.middlewares";

const router = Router();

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
router.get(
    "/dashboard/admin",
    authMiddleware,
    authorize("ADMIN"),
    getAdminDashboard
);

router.get(
    "/dashboard/hospital",
    authMiddleware,
    authorize("HOSPITAL_ADMIN"),
    getHospitalDashboard
);

router.get(
    "/dashboard/doctor",
    authMiddleware,
    authorize("DOCTOR"),
    getDoctorDashboardSelf
);

router.get(
    "/dashboard/patient",
    authMiddleware,
    authorize("PATIENT"),
    getPatientDashboardSelf
);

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
router.get(
    "/dashboard/doctor/:doctorId",
    authMiddleware,
    authorize("DOCTOR"),
    getDoctorDashboard
);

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
router.get(
    "/dashboard/patient/:userId",
    authMiddleware,
    authorize("PATIENT"),
    getPatientDashboard
);

export default router;