import { prisma } from "../config/Prisma";

export const createReportService = async (
    userId: string,
    title: string,
    description: string | undefined,
    fileUrl: string,
    fileName: string,
    publicId?: string,
    fileType?: string
) => {
    const report = await prisma.medicalReport.create({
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

export const getMyReportsService = async (
    userId: string
) => {
    return await prisma.medicalReport.findMany({
        where: {
            userId,
        },
        orderBy: {
            uploadedAt: "desc",
        },
    });
};

export const getReportByIdService = async (
    id: string,
    userId: string
) => {
    return await prisma.medicalReport.findFirst({
        where: {
            id,
            userId,
        },
    });
};

export const deleteReportService = async (
    id: string,
    userId: string
) => {
    const report = await prisma.medicalReport.findFirst({
        where: {
            id,
            userId,
        },
    });

    if (!report) {
        throw new Error("Report not found");
    }

    return await prisma.medicalReport.delete({
        where: {
            id,
        },
    });
};