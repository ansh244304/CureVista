import { Role } from "@prisma/client";
import { prisma } from "../config/Prisma";
import { AppError } from "../utils/AppError";

const ROLES: Role[] = [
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

export const getAdminUsersService = async (
    role?: string
) => {

    const where =
        role && ROLES.includes(role as Role)
            ? { role: role as Role }
            : {};

    return prisma.user.findMany({
        where,
        select: userSelect,
        orderBy: {
            createdAt: "desc",
        },
    });
};

export const updateUserRoleService = async (
    id: string,
    role: Role
) => {

    if (!ROLES.includes(role)) {
        throw new AppError("Invalid role", 400);
    }

    const user = await prisma.user.findUnique({
        where: { id },
        select: { id: true },
    });

    if (!user) {
        throw new AppError("User not found", 404);
    }

    // Removing hospital admin access also detaches the hospital.
    if (role !== "HOSPITAL_ADMIN") {
        return prisma.$transaction(async (tx) => {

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

    return prisma.user.update({
        where: { id },
        data: { role },
        select: userSelect,
    });
};

