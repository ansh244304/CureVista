"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteSurgery = exports.updateSurgery = exports.getSurgeryById = exports.getAllSurgeries = exports.createSurgery = void 0;
const Prisma_1 = require("../config/Prisma");
const createSurgery = async (data) => {
    return await Prisma_1.prisma.surgery.create({
        data: {
            name: data.name,
            category: data.category,
            description: data.description,
        },
    });
};
exports.createSurgery = createSurgery;
const getAllSurgeries = async () => {
    return await Prisma_1.prisma.surgery.findMany({
        orderBy: {
            name: "asc",
        },
    });
};
exports.getAllSurgeries = getAllSurgeries;
const getSurgeryById = async (id) => {
    return await Prisma_1.prisma.surgery.findUnique({
        where: { id },
    });
};
exports.getSurgeryById = getSurgeryById;
const updateSurgery = async (id, data) => {
    return await Prisma_1.prisma.surgery.update({
        where: { id },
        data,
    });
};
exports.updateSurgery = updateSurgery;
const deleteSurgery = async (id) => {
    return await Prisma_1.prisma.surgery.delete({
        where: { id },
    });
};
exports.deleteSurgery = deleteSurgery;
