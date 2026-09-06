import { prisma } from "../config/Prisma";

export const createDoctorService = async (data: any) => {

    const user = await prisma.user.findUnique({
        where: {
            id: data.userId,
        },
    });

    if (!user) {
        throw new Error("User not found");
    }

    const hospital = await prisma.hospital.findUnique({
        where: {
            id: data.hospitalId,
        },
    });

    if (!hospital) {
        throw new Error("Hospital not found");
    }

    const doctor = await prisma.doctor.create({
        data,
    });

    return doctor;
};

export const getAllDoctorsService = async () => {

    const doctors = await prisma.doctor.findMany({
        include: {
            user: true,
            hospital: true,
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    return doctors;
};

export const getDoctorByIdService = async (id: string) => {

    const doctor = await prisma.doctor.findUnique({
        where: {
            id,
        },
        include: {
            user: true,
            hospital: true,
        },
    });

    return doctor;
};

export const updateDoctorService = async (
    id: string,
    data: any
) => {

    const doctor = await prisma.doctor.update({
        where: {
            id,
        },
        data,
    });

    return doctor;
};

export const deleteDoctorService = async (id: string) => {

    const doctor = await prisma.doctor.delete({
        where: {
            id,
        },
    });

    return doctor;
};