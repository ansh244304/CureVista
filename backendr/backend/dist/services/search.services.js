"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAppointmentsByStatusService = exports.getAppointmentsByDoctorService = exports.getAppointmentsByUserService = exports.getDoctorsByHospitalService = exports.searchDoctorBySpecializationService = exports.searchHospitalByCityService = void 0;
const Prisma_1 = require("../config/Prisma");
const searchHospitalByCityService = async (city) => {
    return await Prisma_1.prisma.hospital.findMany({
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
exports.searchHospitalByCityService = searchHospitalByCityService;
const searchDoctorBySpecializationService = async (specialization) => {
    return await Prisma_1.prisma.doctor.findMany({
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
exports.searchDoctorBySpecializationService = searchDoctorBySpecializationService;
const getDoctorsByHospitalService = async (hospitalId) => {
    return await Prisma_1.prisma.doctor.findMany({
        where: {
            hospitalId,
        },
        include: {
            user: true,
        },
    });
};
exports.getDoctorsByHospitalService = getDoctorsByHospitalService;
const getAppointmentsByUserService = async (userId) => {
    return await Prisma_1.prisma.appointment.findMany({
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
exports.getAppointmentsByUserService = getAppointmentsByUserService;
const getAppointmentsByDoctorService = async (doctorId) => {
    return await Prisma_1.prisma.appointment.findMany({
        where: {
            doctorId,
        },
        include: {
            user: true,
        },
    });
};
exports.getAppointmentsByDoctorService = getAppointmentsByDoctorService;
const getAppointmentsByStatusService = async (status) => {
    return await Prisma_1.prisma.appointment.findMany({
        where: {
            status,
        },
        include: {
            user: true,
            doctor: true,
        },
    });
};
exports.getAppointmentsByStatusService = getAppointmentsByStatusService;
