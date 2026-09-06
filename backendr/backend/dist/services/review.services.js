"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteReviewService = exports.updateReviewService = exports.getReviewByIdService = exports.getAllReviewsService = exports.createReviewService = void 0;
const Prisma_1 = require("../config/Prisma");
const createReviewService = async (data) => {
    const user = await Prisma_1.prisma.user.findUnique({
        where: { id: data.userId },
    });
    if (!user) {
        throw new Error("User not found");
    }
    const doctor = await Prisma_1.prisma.doctor.findUnique({
        where: { id: data.doctorId },
    });
    if (!doctor) {
        throw new Error("Doctor not found");
    }
    const appointment = await Prisma_1.prisma.appointment.findFirst({
        where: {
            userId: data.userId,
            doctorId: data.doctorId,
            status: "COMPLETED",
        },
    });
    if (!appointment) {
        throw new Error("You can only review a doctor after completing an appointment with them");
    }
    const existingReview = await Prisma_1.prisma.review.findFirst({
        where: {
            userId: data.userId,
            doctorId: data.doctorId,
        },
    });
    if (existingReview) {
        throw new Error("You have already reviewed this doctor");
    }
    return await Prisma_1.prisma.review.create({
        data,
    });
};
exports.createReviewService = createReviewService;
const getAllReviewsService = async () => {
    return await Prisma_1.prisma.review.findMany({
        include: {
            user: true,
            doctor: {
                include: {
                    hospital: true,
                },
            },
        },
        orderBy: {
            createdAt: "desc",
        },
    });
};
exports.getAllReviewsService = getAllReviewsService;
const getReviewByIdService = async (id) => {
    return await Prisma_1.prisma.review.findUnique({
        where: { id },
        include: {
            user: true,
            doctor: {
                include: {
                    hospital: true,
                },
            },
        },
    });
};
exports.getReviewByIdService = getReviewByIdService;
const updateReviewService = async (id, data) => {
    return await Prisma_1.prisma.review.update({
        where: { id },
        data,
    });
};
exports.updateReviewService = updateReviewService;
const deleteReviewService = async (id) => {
    return await Prisma_1.prisma.review.delete({
        where: { id },
    });
};
exports.deleteReviewService = deleteReviewService;
