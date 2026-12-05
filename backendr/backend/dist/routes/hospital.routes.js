"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const hospital_controllers_1 = require("../controllers/hospital.controllers");
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const role_middlewares_1 = require("../middlewares/role.middlewares");
const router = (0, express_1.Router)();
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
router.post("/hospitals", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN"), hospital_controllers_1.createHospital);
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
router.get("/hospitals", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN", "DOCTOR", "PATIENT", "HOSPITAL_ADMIN"), hospital_controllers_1.getAllHospitals);
router.get("/hospitals/my", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("HOSPITAL_ADMIN"), hospital_controllers_1.getMyHospital);
router.patch("/hospitals/:id/admin", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN"), hospital_controllers_1.assignHospitalAdmin);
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
router.get("/hospitals/:id", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN", "DOCTOR", "PATIENT", "HOSPITAL_ADMIN"), hospital_controllers_1.getHospitalById);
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
router.put("/hospitals/:id", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN", "HOSPITAL_ADMIN"), hospital_controllers_1.updateHospital);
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
router.delete("/hospitals/:id", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN"), hospital_controllers_1.deleteHospital);
exports.default = router;
