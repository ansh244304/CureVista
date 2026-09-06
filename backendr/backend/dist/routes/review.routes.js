"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const review_controllers_1 = require("../controllers/review.controllers");
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const role_middlewares_1 = require("../middlewares/role.middlewares");
const router = (0, express_1.Router)();
/**
 * @swagger
 * tags:
 *   name: Reviews
 *   description: Review Management APIs
 */
/**
 * CREATE REVIEW
 */
router.post("/reviews", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("PATIENT"), review_controllers_1.createReview);
/**
 * GET ALL REVIEWS
 */
router.get("/reviews", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN", "DOCTOR", "PATIENT"), review_controllers_1.getAllReviews);
/**
 * GET REVIEWS FOR A DOCTOR
 *
 * IMPORTANT:
 * This must come before /reviews/:id
 */
router.get("/reviews/doctor/:doctorId", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN", "DOCTOR", "PATIENT"), review_controllers_1.getDoctorReviews);
/**
 * GET REVIEW BY ID
 */
router.get("/reviews/:id", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN", "DOCTOR", "PATIENT"), review_controllers_1.getReviewById);
/**
 * UPDATE REVIEW
 */
router.put("/reviews/:id", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("PATIENT"), review_controllers_1.updateReview);
/**
 * DELETE REVIEW
 */
router.delete("/reviews/:id", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN", "PATIENT"), review_controllers_1.deleteReview);
exports.default = router;
