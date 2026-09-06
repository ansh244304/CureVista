import { prisma } from "../config/Prisma";

export const getAdminDashboardService = async () => {

    const totalUsers = await prisma.user.count();

    const totalDoctors = await prisma.doctor.count();

    const totalHospitals = await prisma.hospital.count();

    const totalAppointments = await prisma.appointment.count();

    const totalReviews = await prisma.review.count();

    return {
        totalUsers,
        totalDoctors,
        totalHospitals,
        totalAppointments,
        totalReviews,
    };
};

export const getDoctorDashboardService = async (
    doctorId: string
) => {

    const totalAppointments =
        await prisma.appointment.count({
            where: {
                doctorId,
            },
        });

    const pendingAppointments =
        await prisma.appointment.count({
            where: {
                doctorId,
                status: "PENDING",
            },
        });

    const completedAppointments =
        await prisma.appointment.count({
            where: {
                doctorId,
                status: "COMPLETED",
            },
        });

    const totalReviews =
        await prisma.review.count({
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

export const getPatientDashboardService = async (
    userId: string
) => {

    const totalAppointments =
        await prisma.appointment.count({
            where: {
                userId,
            },
        });

    const pendingAppointments =
        await prisma.appointment.count({
            where: {
                userId,
                status: "PENDING",
            },
        });

    const completedAppointments =
        await prisma.appointment.count({
            where: {
                userId,
                status: "COMPLETED",
            },
        });

    const cancelledAppointments =
        await prisma.appointment.count({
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