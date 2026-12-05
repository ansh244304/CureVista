import { prisma } from "../config/Prisma";
import { AppError } from "../utils/AppError";
import { Prisma } from "@prisma/client";

export const createHospitalService = async (data: any) => {

    const hospital = await prisma.hospital.create({
        data,
    });

    return hospital;
};



//get all hospitals
export const getAllHospitalsService = async () => {
    const hospitals = await prisma.hospital.findMany({
        orderBy: {
            createdAt: "desc",
        },
    });

    return hospitals;
};

export const getMyHospitalService = async (userId: string) => {

    const hospital = await prisma.hospital.findUnique({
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
        throw new AppError(
            "No hospital is assigned to this administrator. Please contact the platform administrator.",
            404
        );
    }

    return hospital;
};

const hospitalAdminSelect = {
    id: true,
    name: true,
    email: true,
    role: true,
    phone: true,
} as const;

const isAssignmentConflictError = (error: unknown): boolean => {
    if (typeof error !== "object" || error === null || !("code" in error)) {
        return false;
    }

    const code = (error as { code?: string }).code;

    // P2002: unique constraint (one admin cannot manage two hospitals).
    // P2034: serializable transaction write conflict/deadlock.
    return code === "P2002" || code === "P2034";
};

const lockHospital = async (
    tx: Prisma.TransactionClient,
    hospitalId: string
) => {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${hospitalId})::bigint)`;
};

export const assignHospitalAdminService = async (
    hospitalId: string,
    adminUserId: string,
    options: { replace?: boolean } = {}
) => {
    if (!hospitalId || !adminUserId) {
        throw new AppError("Hospital and admin user are required", 400);
    }

    try {
        return await prisma.$transaction(
            async (tx) => {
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
                    throw new AppError("Hospital not found", 404);
                }

                if (!user) {
                    throw new AppError("Admin user not found", 404);
                }

                if (user.role !== "HOSPITAL_ADMIN") {
                    throw new AppError(
                        "The selected user must have the HOSPITAL_ADMIN role",
                        400
                    );
                }

                if (hospital.adminId === adminUserId) {
                    throw new AppError(
                        "This user is already the administrator of this hospital",
                        409
                    );
                }

                if (hospital.adminId && !options.replace) {
                    throw new AppError(
                        "This hospital already has an administrator. Explicitly replace the current administrator to continue.",
                        409
                    );
                }

                const otherHospital = await tx.hospital.findFirst({
                    where: { adminId: adminUserId },
                    select: { id: true, name: true },
                });

                if (otherHospital) {
                    throw new AppError(
                        "This user is already assigned to another hospital",
                        409
                    );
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
                    throw new AppError(
                        "Hospital administrator assignment conflicted with another request",
                        409
                    );
                }

                return tx.hospital.findUniqueOrThrow({
                    where: { id: hospitalId },
                    include: {
                        admin: {
                            select: hospitalAdminSelect,
                        },
                    },
                });
            },
            { isolationLevel: "Serializable" }
        );
    } catch (error) {
        if (isAssignmentConflictError(error)) {
            throw new AppError(
                "This assignment conflicts with another request. Please refresh and try again.",
                409
            );
        }

        throw error;
    }
};

export const removeHospitalAdminService = async (
    hospitalId: string
) => {
    return prisma.$transaction(async (tx) => {
        await lockHospital(tx, hospitalId);

        const hospital = await tx.hospital.findUnique({
            where: { id: hospitalId },
            select: { id: true, adminId: true },
        });

        if (!hospital) {
            throw new AppError("Hospital not found", 404);
        }

        if (!hospital.adminId) {
            throw new AppError(
                "This hospital has no assigned administrator",
                409
            );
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

export const getAllHospitalsWithAdminService = async () => {
    return prisma.hospital.findMany({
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

export const getAssignedHospitalIdService = async (
    userId: string
) => {
    const hospital = await prisma.hospital.findUnique({
        where: { adminId: userId },
        select: { id: true },
    });

    if (!hospital) {
        throw new AppError(
            "No hospital is assigned to this administrator. Please contact the platform administrator.",
            404
        );
    }

    return hospital.id;
};

export const getHospitalByIdService = async (id: string) => {

    const hospital = await prisma.hospital.findUnique({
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




export const updateHospitalService = async (
  id: string,
  data: any
) => {
  const hospital = await prisma.hospital.update({
    where: {
      id,
    },
    data,
  });

  return hospital;
};





export const deleteHospitalService = async (id: string) => {
  const hospital = await prisma.hospital.delete({
    where: {
      id,
    },
  });

  return hospital;
};
