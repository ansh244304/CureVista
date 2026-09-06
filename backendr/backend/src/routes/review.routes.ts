import { Router } from "express";

import {
  createReview,
  getAllReviews,
  getReviewById,
  updateReview,
  deleteReview,
  getDoctorReviews,
} from "../controllers/review.controllers";

import { authMiddleware } from "../middlewares/auth.middlewares";
import { authorize } from "../middlewares/role.middlewares";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Reviews
 *   description: Review Management APIs
 */

/**
 * CREATE REVIEW
 */
router.post(
  "/reviews",
  authMiddleware,
  authorize("PATIENT"),
  createReview
);

/**
 * GET ALL REVIEWS
 */
router.get(
  "/reviews",
  authMiddleware,
  authorize("ADMIN", "DOCTOR", "PATIENT"),
  getAllReviews
);

/**
 * GET REVIEWS FOR A DOCTOR
 *
 * IMPORTANT:
 * This must come before /reviews/:id
 */
router.get(
  "/reviews/doctor/:doctorId",
  authMiddleware,
  authorize("ADMIN", "DOCTOR", "PATIENT"),
  getDoctorReviews
);

/**
 * GET REVIEW BY ID
 */
router.get(
  "/reviews/:id",
  authMiddleware,
  authorize("ADMIN", "DOCTOR", "PATIENT"),
  getReviewById
);

/**
 * UPDATE REVIEW
 */
router.put(
  "/reviews/:id",
  authMiddleware,
  authorize("PATIENT"),
  updateReview
);

/**
 * DELETE REVIEW
 */
router.delete(
  "/reviews/:id",
  authMiddleware,
  authorize("ADMIN", "PATIENT"),
  deleteReview
);

export default router;