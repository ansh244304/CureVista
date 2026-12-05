"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPatientDashboardService = exports.getDoctorDashboardByUserService = exports.getDoctorDashboardService = exports.getHospitalByAdminService = exports.getHospitalDashboardService = exports.getAdminDashboardService = void 0;
const Prisma_1 = require("../config/Prisma");
const AppError_1 = require("../utils/AppError");
const getAdminDashboardService = async () => {
    const [totalUsers, totalDoctors, totalHospitals, totalAppointments, totalReviews, totalSurgeryBookings, pendingAppointments, confirmedAppointments,] = await Promise.all([
        Prisma_1.prisma.user.count(),
        Prisma_1.prisma.doctor.count(),
        Prisma_1.prisma.hospital.count(),
        Prisma_1.prisma.appointment.count(),
        Prisma_1.prisma.review.count(),
        Prisma_1.prisma.surgeryBooking.count(),
        Prisma_1.prisma.appointment.count({ where: { status: "PENDING" } }),
        Prisma_1.prisma.appointment.count({ where: { status: "CONFIRMED" } }),
    ]);
    return {
        totalUsers,
        totalDoctors,
        totalHospitals,
        totalAppointments,
        totalReviews,
        totalSurgeryBookings,
        pendingAppointments,
        confirmedAppointments,
    };
};
exports.getAdminDashboardService = getAdminDashboardService;
const getHospitalDashboardService = async (hospitalId) => {
    const [totalDoctors, totalAppointments, pendingAppointments, confirmedAppointments, totalSurgeryBookings, completedSurgeryBookings, revenue, patients,] = await Promise.all([
        Prisma_1.prisma.doctor.count({ where: { hospitalId } }),
        Prisma_1.prisma.appointment.count({ where: { doctor: { hospitalId } } }),
        Prisma_1.prisma.appointment.count({
            where: { doctor: { hospitalId }, status: "PENDING" },
        }),
        Prisma_1.prisma.appointment.count({
            where: { doctor: { hospitalId }, status: "CONFIRMED" },
        }),
        Prisma_1.prisma.surgeryBooking.count({ where: { hospitalId } }),
        Prisma_1.prisma.surgeryBooking.count({
            where: { hospitalId, status: "COMPLETED" },
        }),
        Prisma_1.prisma.surgeryBooking.aggregate({
            where: { hospitalId, status: { in: ["CONFIRMED", "COMPLETED"] } },
            _sum: { amount: true },
        }),
        Prisma_1.prisma.appointment.findMany({
            where: { doctor: { hospitalId } },
            distinct: ["userId"],
            select: { userId: true },
        }),
    ]);
    return {
        totalDoctors,
        totalPatients: patients.length,
        totalAppointments,
        pendingAppointments,
        confirmedAppointments,
        totalSurgeryBookings,
        completedSurgeryBookings,
        surgeryRevenue: revenue._sum.amount ?? 0,
    };
};
exports.getHospitalDashboardService = getHospitalDashboardService;
const getHospitalByAdminService = async (userId) => {
    const hospital = await Prisma_1.prisma.hospital.findUnique({
        where: { adminId: userId },
        include: {
            doctors: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            image: true,
                        },
                    },
                },
                orderBy: { createdAt: "desc" },
            },
        },
    });
    if (!hospital) {
        throw new AppError_1.AppError("No hospital is assigned to this administrator. Please contact the platform administrator.", 404);
    }
    return hospital;
};
exports.getHospitalByAdminService = getHospitalByAdminService;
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
const getDoctorDashboardByUserService = async (userId) => {
    const doctor = await Prisma_1.prisma.doctor.findUnique({
        where: { userId },
        select: { id: true },
    });
    if (!doctor) {
        throw new AppError_1.AppError("Doctor profile not found", 404);
    }
    const dashboard = await (0, exports.getDoctorDashboardService)(doctor.id);
    return {
        doctorId: doctor.id,
        ...dashboard,
    };
};
exports.getDoctorDashboardByUserService = getDoctorDashboardByUserService;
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
