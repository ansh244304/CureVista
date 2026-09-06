import { Router } from "express";
import {
  sendOtpController,
  verifyOtpController,
} from "../controllers/otp.controllers";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: OTP
 *   description: OTP Verification APIs
 */

/**
 * @swagger
 * /send-otp:
 *   post:
 *     summary: Send OTP to email
 *     description: Generates and sends a One-Time Password (OTP) to the user's email.
 *     tags: [OTP]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *     responses:
 *       200:
 *         description: OTP sent successfully.
 *       400:
 *         description: Invalid email.
 *       500:
 *         description: Internal server error.
 */
router.post("/send-otp", sendOtpController);

/**
 * @swagger
 * /verify-otp:
 *   post:
 *     summary: Verify OTP
 *     description: Verifies the OTP sent to the user's email.
 *     tags: [OTP]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               otp:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: OTP verified successfully.
 *       400:
 *         description: Invalid or expired OTP.
 *       500:
 *         description: Internal server error.
 */
router.post("/verify-otp", verifyOtpController);

export default router;