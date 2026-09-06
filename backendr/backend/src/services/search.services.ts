import { prisma } from "../config/Prisma";

export const searchHospitalByCityService = async (city: string) => {

    return await prisma.hospital.findMany({

        where: {
            city: {
                contains: city,
                mode: "insensitive",
            },
        },

        orderBy: {
            name: "asc",
        },

    });

};

export const searchDoctorBySpecializationService = async (
    specialization: string
) => {

    return await prisma.doctor.findMany({

        where: {

            specialization: {
                contains: specialization,
                mode: "insensitive",
            },

        },

        include: {

            user: true,
            hospital: true,

        },

    });

};

export const getDoctorsByHospitalService = async (
    hospitalId: string
) => {

    return await prisma.doctor.findMany({

        where: {
            hospitalId,
        },

        include: {
            user: true,
        },

    });

};

export const getAppointmentsByUserService = async (
    userId: string
) => {

    return await prisma.appointment.findMany({

        where: {
            userId,
        },

        include: {
            doctor: {
                include: {
                    hospital: true,
                },
            },
        },

    });

};

export const getAppointmentsByDoctorService = async (
    doctorId: string
) => {

    return await prisma.appointment.findMany({

        where: {
            doctorId,
        },

        include: {
            user: true,
        },

    });

};

export const getAppointmentsByStatusService = async (
    status: any
) => {

    return await prisma.appointment.findMany({

        where: {
            status,
        },

        include: {
            user: true,
            doctor: true,
        },

    });

};