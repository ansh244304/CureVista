"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareSurgeryService = exports.getSurgeryByIdService = exports.getAllSurgeriesService = void 0;
const Prisma_1 = require("../config/Prisma");
const getAllSurgeriesService = async () => {
    return await Prisma_1.prisma.surgery.findMany({
        orderBy: {
            name: "asc",
        },
    });
};
exports.getAllSurgeriesService = getAllSurgeriesService;
const getSurgeryByIdService = async (id) => {
    return await Prisma_1.prisma.surgery.findUnique({
        where: {
            id,
        },
    });
};
exports.getSurgeryByIdService = getSurgeryByIdService;
const compareSurgeryService = async (surgeryId) => {
    return await Prisma_1.prisma.surgery.findUnique({
        where: {
            id: surgeryId,
        },
        include: {
            hospitals: {
                include: {
                    hospital: true,
                },
                orderBy: {
                    price: "asc",
                },
            },
        },
    });
};
exports.compareSurgeryService = compareSurgeryService;
