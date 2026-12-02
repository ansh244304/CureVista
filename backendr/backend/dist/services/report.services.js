"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteReportService = exports.getReportByIdService = exports.getMyReportsService = exports.createReportService = void 0;
const Prisma_1 = require("../config/Prisma");
const createReportService = async (userId, title, description, fileUrl, fileName, publicId, fileType) => {
    const report = await Prisma_1.prisma.medicalReport.create({
        data: {
            userId,
            title,
            fileUrl,
            fileName,
            publicId,
            fileType,
        },
    });
    return report;
};
exports.createReportService = createReportService;
const getMyReportsService = async (userId) => {
    return await Prisma_1.prisma.medicalReport.findMany({
        where: {
            userId,
        },
        orderBy: {
            uploadedAt: "desc",
        },
    });
};
exports.getMyReportsService = getMyReportsService;
const getReportByIdService = async (id, userId) => {
    return await Prisma_1.prisma.medicalReport.findFirst({
        where: {
            id,
            userId,
        },
    });
};
exports.getReportByIdService = getReportByIdService;
const deleteReportService = async (id, userId) => {
    const report = await Prisma_1.prisma.medicalReport.findFirst({
        where: {
            id,
            userId,
        },
    });
    if (!report) {
        throw new Error("Report not found");
    }
    return await Prisma_1.prisma.medicalReport.delete({
        where: {
            id,
        },
    });
};
exports.deleteReportService = deleteReportService;
