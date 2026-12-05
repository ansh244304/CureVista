import { Router } from "express";

import {
    assignHospitalAdmin,
    createHospital,
    getAllHospitals,
    getHospitalById,
    getMyHospital,
    updateHospital,
    deleteHospital,
} from "../controllers/hospital.controllers";

import { authMiddleware } from "../middlewares/auth.middlewares";
import { authorize } from "../middlewares/role.middlewares";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Hospitals
 *   description: Hospital Management APIs
 */

/**
 * @swagger
 * /hospitals:
 *   post:
 *     summary: Create a new hospital
 *     description: Only an Admin can create a hospital.
 *     tags: [Hospitals]
 *     responses:
 *       201:
 *         description: Hospital created successfully.
 *       400:
 *         description: Invalid request.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 */
router.post(
    "/hospitals",
    authMiddleware,
    authorize("ADMIN"),
    createHospital
);

/**
 * @swagger
 * /hospitals:
 *   get:
 *     summary: Get all hospitals
 *     description: Returns a list of all hospitals.
 *     tags: [Hospitals]
 *     responses:
 *       200:
 *         description: Hospitals fetched successfully.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 */
router.get(
    "/hospitals",
    authMiddleware,
    authorize("ADMIN", "DOCTOR", "PATIENT", "HOSPITAL_ADMIN"),
    getAllHospitals
);

router.get(
    "/hospitals/my",
    authMiddleware,
    authorize("HOSPITAL_ADMIN"),
    getMyHospital
);

router.patch(
    "/hospitals/:id/admin",
    authMiddleware,
    authorize("ADMIN"),
    assignHospitalAdmin
);

/**
 * @swagger
 * /hospitals/{id}:
 *   get:
 *     summary: Get hospital by ID
 *     description: Returns details of a hospital.
 *     tags: [Hospitals]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Hospital ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Hospital fetched successfully.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       404:
 *         description: Hospital not found.
 */
router.get(
    "/hospitals/:id",
    authMiddleware,
    authorize("ADMIN", "DOCTOR", "PATIENT", "HOSPITAL_ADMIN"),
    getHospitalById
);

/**
 * @swagger
 * /hospitals/{id}:
 *   put:
 *     summary: Update hospital
 *     description: Only an Admin can update hospital details.
 *     tags: [Hospitals]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Hospital ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Hospital updated successfully.
 *       400:
 *         description: Invalid request.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       404:
 *         description: Hospital not found.
 */
router.put(
    "/hospitals/:id",
    authMiddleware,
    authorize("ADMIN", "HOSPITAL_ADMIN"),
    updateHospital
);

/**
 * @swagger
 * /hospitals/{id}:
 *   delete:
 *     summary: Delete hospital
 *     description: Only an Admin can delete a hospital.
 *     tags: [Hospitals]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Hospital ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Hospital deleted successfully.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       404:
 *         description: Hospital not found.
 */
router.delete(
    "/hospitals/:id",
    authMiddleware,
    authorize("ADMIN"),
    deleteHospital
);

export default router;