"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPatientDashboardService = exports.getDoctorDashboardService = exports.getAdminDashboardService = void 0;
const Prisma_1 = require("../config/Prisma");
const getAdminDashboardService = async () => {
    const totalUsers = await Prisma_1.prisma.user.count();
    const totalDoctors = await Prisma_1.prisma.doctor.count();
    const totalHospitals = await Prisma_1.prisma.hospital.count();
    const totalAppointments = await Prisma_1.prisma.appointment.count();
    const totalReviews = await Prisma_1.prisma.review.count();
    return {
        totalUsers,
        totalDoctors,
        totalHospitals,
        totalAppointments,
        totalReviews,
    };
};
exports.getAdminDashboardService = getAdminDashboardService;
const getDoctorDashboardService = async (doctorId) => {
    const totalAppointments = await Prisma_1.prisma.appointment.count({
        where: {
            doctorId,
        },
    });
    const pendingAppointments = await Prisma_1.prisma.appointment.count({
        where: {
            doctorId,
            status: "PENDING",
        },
    });
    const completedAppointments = await Prisma_1.prisma.appointment.count({
        where: {
            doctorId,
            status: "COMPLETED",
        },
    });
    const totalReviews = await Prisma_1.prisma.review.count({
        where: {
            doctorId,
        },
    });
    return {
        totalAppointments,
        pendingAppointments,
        completedAppointments,
        totalReviews,
    };
};
exports.getDoctorDashboardService = getDoctorDashboardService;
const getPatientDashboardService = async (userId) => {
    const totalAppointments = await Prisma_1.prisma.appointment.count({
        where: {
            userId,
        },
    });
    const pendingAppointments = await Prisma_1.prisma.appointment.count({
        where: {
            userId,
            status: "PENDING",
        },
    });
    const completedAppointments = await Prisma_1.prisma.appointment.count({
        where: {
            userId,
            status: "COMPLETED",
        },
    });
    const cancelledAppointments = await Prisma_1.prisma.appointment.count({
        where: {
            userId,
            status: "CANCELLED",
        },
    });
    return {
        totalAppointments,
        pendingAppointments,
        completedAppointments,
        cancelledAppointments,
    };
};
exports.getPatientDashboardService = getPatientDashboardService;
