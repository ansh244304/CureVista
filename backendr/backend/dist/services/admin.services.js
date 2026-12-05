"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUserRoleService = exports.getAdminUsersService = void 0;
const Prisma_1 = require("../config/Prisma");
const AppError_1 = require("../utils/AppError");
const ROLES = [
    "PATIENT",
    "DOCTOR",
    "HOSPITAL_ADMIN",
    "ADMIN",
];
const userSelect = {
    id: true,
    name: true,
    email: true,
    role: true,
    phone: true,
    createdAt: true,
};
const getAdminUsersService = async (role) => {
    const where = role && ROLES.includes(role)
        ? { role: role }
        : {};
    return Prisma_1.prisma.user.findMany({
        where,
        select: userSelect,
        orderBy: {
            createdAt: "desc",
        },
    });
};
exports.getAdminUsersService = getAdminUsersService;
const updateUserRoleService = async (id, role) => {
    if (!ROLES.includes(role)) {
        throw new AppError_1.AppError("Invalid role", 400);
    }
    const user = await Prisma_1.prisma.user.findUnique({
        where: { id },
        select: { id: true },
    });
    if (!user) {
        throw new AppError_1.AppError("User not found", 404);
    }
    // Removing hospital admin access also detaches the hospital.
    if (role !== "HOSPITAL_ADMIN") {
        return Prisma_1.prisma.$transaction(async (tx) => {
            await tx.hospital.updateMany({
                where: { adminId: id },
                data: { adminId: null },
            });
            return tx.user.update({
                where: { id },
                data: { role },
                select: userSelect,
            });
        });
    }
    return Prisma_1.prisma.user.update({
        where: { id },
        data: { role },
        select: userSelect,
    });
};
exports.updateUserRoleService = updateUserRoleService;
