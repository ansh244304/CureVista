"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteDoctorService = exports.updateDoctorService = exports.getDoctorByIdService = exports.getAllDoctorsService = exports.createDoctorService = void 0;
const Prisma_1 = require("../config/Prisma");
const createDoctorService = async (data) => {
    const user = await Prisma_1.prisma.user.findUnique({
        where: {
            id: data.userId,
        },
    });
    if (!user) {
        throw new Error("User not found");
    }
    const hospital = await Prisma_1.prisma.hospital.findUnique({
        where: {
            id: data.hospitalId,
        },
    });
    if (!hospital) {
        throw new Error("Hospital not found");
    }
    const doctor = await Prisma_1.prisma.doctor.create({
        data,
    });
    return doctor;
};
exports.createDoctorService = createDoctorService;
const getAllDoctorsService = async () => {
    const doctors = await Prisma_1.prisma.doctor.findMany({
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
exports.getAllDoctorsService = getAllDoctorsService;
const getDoctorByIdService = async (id) => {
    const doctor = await Prisma_1.prisma.doctor.findUnique({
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
exports.getDoctorByIdService = getDoctorByIdService;
const updateDoctorService = async (id, data) => {
    const doctor = await Prisma_1.prisma.doctor.update({
        where: {
            id,
        },
        data,
    });
    return doctor;
};
exports.updateDoctorService = updateDoctorService;
const deleteDoctorService = async (id) => {
    const doctor = await Prisma_1.prisma.doctor.delete({
        where: {
            id,
        },
    });
    return doctor;
};
exports.deleteDoctorService = deleteDoctorService;
