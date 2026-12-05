"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteHospitalService = exports.updateHospitalService = exports.getHospitalByIdService = exports.getAssignedHospitalIdService = exports.getAllHospitalsWithAdminService = exports.removeHospitalAdminService = exports.assignHospitalAdminService = exports.getMyHospitalService = exports.getAllHospitalsService = exports.createHospitalService = void 0;
const Prisma_1 = require("../config/Prisma");
const AppError_1 = require("../utils/AppError");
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
const getMyHospitalService = async (userId) => {
    const hospital = await Prisma_1.prisma.hospital.findUnique({
        where: {
            adminId: userId,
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
                    createdAt: "desc",
                },
            },
        },
    });
    if (!hospital) {
        throw new AppError_1.AppError("No hospital is assigned to this administrator. Please contact the platform administrator.", 404);
    }
    return hospital;
};
exports.getMyHospitalService = getMyHospitalService;
const hospitalAdminSelect = {
    id: true,
    name: true,
    email: true,
    role: true,
    phone: true,
};
const isUniqueConstraintError = (error) => typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "P2002";
const lockHospital = async (tx, hospitalId) => {
    await tx.$executeRaw `SELECT pg_advisory_xact_lock(hashtext(${hospitalId})::bigint)`;
};
const assignHospitalAdminService = async (hospitalId, adminUserId, options = {}) => {
    if (!hospitalId || !adminUserId) {
        throw new AppError_1.AppError("Hospital and admin user are required", 400);
    }
    try {
        return await Prisma_1.prisma.$transaction(async (tx) => {
            // Serialize concurrent assignments for the same hospital.
            await lockHospital(tx, hospitalId);
            const [hospital, user] = await Promise.all([
                tx.hospital.findUnique({
                    where: { id: hospitalId },
                    select: { id: true, adminId: true },
                }),
                tx.user.findUnique({
                    where: { id: adminUserId },
                    select: { id: true, role: true },
                }),
            ]);
            if (!hospital) {
                throw new AppError_1.AppError("Hospital not found", 404);
            }
            if (!user) {
                throw new AppError_1.AppError("Admin user not found", 404);
            }
            if (user.role !== "HOSPITAL_ADMIN") {
                throw new AppError_1.AppError("The selected user must have the HOSPITAL_ADMIN role", 400);
            }
            if (hospital.adminId === adminUserId) {
                throw new AppError_1.AppError("This user is already the administrator of this hospital", 409);
            }
            if (hospital.adminId && !options.replace) {
                throw new AppError_1.AppError("This hospital already has an administrator. Explicitly replace the current administrator to continue.", 409);
            }
            const otherHospital = await tx.hospital.findFirst({
                where: { adminId: adminUserId },
                select: { id: true, name: true },
            });
            if (otherHospital) {
                throw new AppError_1.AppError("This user is already assigned to another hospital", 409);
            }
            // Conditional write guarantees the hospital was still empty
            // (unless replacing) at the moment of assignment.
            const updated = await tx.hospital.updateMany({
                where: {
                    id: hospitalId,
                    ...(options.replace ? {} : { adminId: null }),
                },
                data: { adminId: adminUserId },
            });
            if (updated.count !== 1) {
                throw new AppError_1.AppError("Hospital administrator assignment conflicted with another request", 409);
            }
            return tx.hospital.findUniqueOrThrow({
                where: { id: hospitalId },
                include: {
                    admin: {
                        select: hospitalAdminSelect,
                    },
                },
            });
        }, { isolationLevel: "Serializable" });
    }
    catch (error) {
        if (isUniqueConstraintError(error)) {
            throw new AppError_1.AppError("This user is already assigned to another hospital", 409);
        }
        throw error;
    }
};
exports.assignHospitalAdminService = assignHospitalAdminService;
const removeHospitalAdminService = async (hospitalId) => {
    return Prisma_1.prisma.$transaction(async (tx) => {
        await lockHospital(tx, hospitalId);
        const hospital = await tx.hospital.findUnique({
            where: { id: hospitalId },
            select: { id: true, adminId: true },
        });
        if (!hospital) {
            throw new AppError_1.AppError("Hospital not found", 404);
        }
        if (!hospital.adminId) {
            throw new AppError_1.AppError("This hospital has no assigned administrator", 409);
        }
        await tx.hospital.update({
            where: { id: hospitalId },
            data: { adminId: null },
        });
        return {
            id: hospitalId,
            adminId: null,
        };
    });
};
exports.removeHospitalAdminService = removeHospitalAdminService;
const getAllHospitalsWithAdminService = async () => {
    return Prisma_1.prisma.hospital.findMany({
        orderBy: { createdAt: "desc" },
        include: {
            admin: {
                select: hospitalAdminSelect,
            },
            _count: {
                select: { doctors: true },
            },
        },
    });
};
exports.getAllHospitalsWithAdminService = getAllHospitalsWithAdminService;
const getAssignedHospitalIdService = async (userId) => {
    const hospital = await Prisma_1.prisma.hospital.findUnique({
        where: { adminId: userId },
        select: { id: true },
    });
    if (!hospital) {
        throw new AppError_1.AppError("No hospital is assigned to this administrator. Please contact the platform administrator.", 404);
    }
    return hospital.id;
};
exports.getAssignedHospitalIdService = getAssignedHospitalIdService;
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
