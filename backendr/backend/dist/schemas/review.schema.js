"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateReviewSchema = exports.createReviewSchema = void 0;
const zod_1 = require("zod");
exports.createReviewSchema = zod_1.z.object({
    userId: zod_1.z
        .string()
        .min(1, "Invalid User ID"),
    doctorId: zod_1.z
        .string()
        .uuid("Invalid Doctor ID"),
    rating: zod_1.z
        .number()
        .int()
        .min(1, "Rating must be at least 1")
        .max(5, "Rating cannot exceed 5"),
    comment: zod_1.z
        .string()
        .optional(),
});
exports.updateReviewSchema = zod_1.z.object({
    rating: zod_1.z
        .number()
        .int()
        .min(1, "Rating must be at least 1")
        .max(5, "Rating cannot exceed 5"),
    comment: zod_1.z
        .string()
        .optional(),
});
