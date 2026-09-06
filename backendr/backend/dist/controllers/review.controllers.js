"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteReview = exports.updateReview = exports.getReviewById = exports.getDoctorReviews = exports.getAllReviews = exports.createReview = void 0;
const Prisma_1 = require("../config/Prisma");
const review_schema_1 = require("../schemas/review.schema");
const review_services_1 = require("../services/review.services");
// CREATE REVIEW
const createReview = async (req, res) => {
    try {
        const data = review_schema_1.createReviewSchema.parse({
            ...req.body,
            userId: req.user.id,
        });
        const review = await (0, review_services_1.createReviewService)(data);
        return res.status(201).json({
            success: true,
            message: "Review created successfully",
            review,
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
exports.createReview = createReview;
// GET ALL REVIEWS
const getAllReviews = async (req, res) => {
    try {
        const reviews = await (0, review_services_1.getAllReviewsService)();
        return res.status(200).json({
            success: true,
            count: reviews.length,
            reviews,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.getAllReviews = getAllReviews;
// GET REVIEWS FOR ONE DOCTOR
const getDoctorReviews = async (req, res) => {
    try {
        const { doctorId } = req.params;
        if (!doctorId) {
            return res.status(400).json({
                success: false,
                message: "Doctor ID is required",
            });
        }
        const reviews = await Prisma_1.prisma.review.findMany({
            where: {
                doctorId,
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        image: true,
                    },
                },
            },
            orderBy: {
                createdAt: "desc",
            },
        });
        return res.status(200).json({
            success: true,
            count: reviews.length,
            reviews,
        });
    }
    catch (error) {
        console.error("GET DOCTOR REVIEWS ERROR:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to fetch doctor reviews",
        });
    }
};
exports.getDoctorReviews = getDoctorReviews;
// GET REVIEW BY ID
const getReviewById = async (req, res) => {
    try {
        const { id } = req.params;
        const review = await (0, review_services_1.getReviewByIdService)(id);
        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found",
            });
        }
        return res.status(200).json({
            success: true,
            review,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.getReviewById = getReviewById;
// UPDATE REVIEW
const updateReview = async (req, res) => {
    try {
        const { id } = req.params;
        const review = await Prisma_1.prisma.review.findUnique({
            where: { id },
        });
        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found",
            });
        }
        if (req.user.role !== "ADMIN" &&
            review.userId !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Access Denied",
            });
        }
        const data = review_schema_1.updateReviewSchema.parse(req.body);
        const updatedReview = await (0, review_services_1.updateReviewService)(id, data);
        return res.status(200).json({
            success: true,
            message: "Review updated successfully",
            review: updatedReview,
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
exports.updateReview = updateReview;
// DELETE REVIEW
const deleteReview = async (req, res) => {
    try {
        const { id } = req.params;
        const review = await Prisma_1.prisma.review.findUnique({
            where: { id },
        });
        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found",
            });
        }
        if (req.user.role !== "ADMIN" &&
            review.userId !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Access Denied",
            });
        }
        await (0, review_services_1.deleteReviewService)(id);
        return res.status(200).json({
            success: true,
            message: "Review deleted successfully",
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.deleteReview = deleteReview;
