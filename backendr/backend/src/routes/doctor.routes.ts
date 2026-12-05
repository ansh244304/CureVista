import { Router } from "express";

import {
    createDoctor,
    getAllDoctors,
    getDoctorById,
    updateDoctor,
    deleteDoctor,
} from "../controllers/doctor.controllers";

import { authMiddleware } from "../middlewares/auth.middlewares";
import { authorize } from "../middlewares/role.middlewares";

const router = Router();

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
router.post(
    "/doctors",
    authMiddleware,
    authorize("ADMIN"),
    createDoctor
);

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
router.get(
    "/doctors",
    authMiddleware,
    authorize("ADMIN", "DOCTOR", "PATIENT", "HOSPITAL_ADMIN"),
    getAllDoctors
);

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
router.get(
    "/doctors/:id",
    authMiddleware,
    authorize("ADMIN", "DOCTOR", "PATIENT", "HOSPITAL_ADMIN"),
    getDoctorById
);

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
router.put(
    "/doctors/:id",
    authMiddleware,
    authorize("ADMIN"),
    updateDoctor
);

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
router.delete(
    "/doctors/:id",
    authMiddleware,
    authorize("ADMIN"),
    deleteDoctor
);

export default router;