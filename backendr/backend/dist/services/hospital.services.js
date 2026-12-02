"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteHospitalService = exports.updateHospitalService = exports.getHospitalByIdService = exports.getAllHospitalsService = exports.createHospitalService = void 0;
const Prisma_1 = require("../config/Prisma");
const createHospitalService = async (data) => {
    const hospital = await Prisma_1.prisma.hospital.create({
        data,
    });
    return hospital;
};
exports.createHospitalService = createHospitalService;
//get all hospitals
const getAllHospitalsService = async () => {
    const hospitals = await Prisma_1.prisma.hospital.findMany({
        orderBy: {
            createdAt: "desc",
        },
    });
    return hospitals;
};
exports.getAllHospitalsService = getAllHospitalsService;
const getHospitalByIdService = async (id) => {
    const hospital = await Prisma_1.prisma.hospital.findUnique({
        where: {
            id,
        },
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
                orderBy: {
                    experienceYrs: "desc",
                },
            },
        },
    });
    return hospital;
};
exports.getHospitalByIdService = getHospitalByIdService;
const updateHospitalService = async (id, data) => {
    const hospital = await Prisma_1.prisma.hospital.update({
        where: {
            id,
        },
        data,
    });
    return hospital;
};
exports.updateHospitalService = updateHospitalService;
const deleteHospitalService = async (id) => {
    const hospital = await Prisma_1.prisma.hospital.delete({
        where: {
            id,
        },
    });
    return hospital;
};
exports.deleteHospitalService = deleteHospitalService;
