import { prisma } from "../config/Prisma";
import { AppError } from "../utils/AppError";

export const getAdminDashboardService = async () => {
    const [
        totalUsers,
        totalDoctors,
        totalHospitals,
        totalAppointments,
        totalReviews,
        totalSurgeryBookings,
        pendingAppointments,
        confirmedAppointments,
    ] = await Promise.all([
        prisma.user.count(),
        prisma.doctor.count(),
        prisma.hospital.count(),
        prisma.appointment.count(),
        prisma.review.count(),
        prisma.surgeryBooking.count(),
        prisma.appointment.count({ where: { status: "PENDING" } }),
        prisma.appointment.count({ where: { status: "CONFIRMED" } }),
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

export const getHospitalDashboardService = async (
    hospitalId: string
) => {
    const [
        totalDoctors,
        totalAppointments,
        pendingAppointments,
        confirmedAppointments,
        totalSurgeryBookings,
        completedSurgeryBookings,
        revenue,
        patients,
    ] = await Promise.all([
        prisma.doctor.count({ where: { hospitalId } }),
        prisma.appointment.count({ where: { doctor: { hospitalId } } }),
        prisma.appointment.count({
            where: { doctor: { hospitalId }, status: "PENDING" },
        }),
        prisma.appointment.count({
            where: { doctor: { hospitalId }, status: "CONFIRMED" },
        }),
        prisma.surgeryBooking.count({ where: { hospitalId } }),
        prisma.surgeryBooking.count({
            where: { hospitalId, status: "COMPLETED" },
        }),
        prisma.surgeryBooking.aggregate({
            where: { hospitalId, status: { in: ["CONFIRMED", "COMPLETED"] } },
            _sum: { amount: true },
        }),
        prisma.appointment.findMany({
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

export const getHospitalByAdminService = async (
    userId: string
) => {
    const hospital = await prisma.hospital.findUnique({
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
        throw new AppError(
            "No hospital is assigned to this administrator. Please contact the platform administrator.",
            404
        );
    }

    return hospital;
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

export const getDoctorDashboardByUserService = async (
    userId: string
) => {
    const doctor = await prisma.doctor.findUnique({
        where: { userId },
        select: { id: true },
    });

    if (!doctor) {
        throw new AppError("Doctor profile not found", 404);
    }

    const dashboard = await getDoctorDashboardService(
        doctor.id
    );

    return {
        doctorId: doctor.id,
        ...dashboard,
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

