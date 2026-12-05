import { Request, Response, NextFunction } from "express";
import { AuthRequest } from "../middlewares/auth.middlewares";
import { prisma } from "../config/Prisma";

import {
    createHospitalSchema,
    updateHospitalSchema,
} from "../schemas/hospital.schema";

import {
    assignHospitalAdminService,
    createHospitalService,
    getAllHospitalsService,
    getHospitalByIdService,
    getMyHospitalService,
    updateHospitalService,
    deleteHospitalService,
} from "../services/hospital.services";

import { AppError } from "../utils/AppError";

export const createHospital = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const data = createHospitalSchema.parse(req.body);

        const hospital = await createHospitalService(data);

        return res.status(201).json({
            success: true,
            message: "Hospital created successfully",
            hospital,
        });
    } catch (error) {
        next(error);
    }
};

export const getAllHospitals = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const hospitals = await getAllHospitalsService();

        return res.status(200).json({
            success: true,
            count: hospitals.length,
            hospitals,
        });
    } catch (error) {
        next(error);
    }
};

export const getMyHospital = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const hospital = await getMyHospitalService(req.user!.id);

        return res.status(200).json({
            success: true,
            hospital,
        });
    } catch (error) {
        next(error);
    }
};

export const assignHospitalAdmin = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;
        const body = req.body as {
            adminUserId?: unknown;
            userId?: unknown;
            replace?: unknown;
        };

        const adminUserId =
            typeof body.adminUserId === "string"
                ? body.adminUserId
                : typeof body.userId === "string"
                    ? body.userId
                    : undefined;

        if (!adminUserId) {
            throw new AppError("adminUserId is required", 400);
        }

        if (
            body.replace !== undefined &&
            typeof body.replace !== "boolean"
        ) {
            throw new AppError("replace must be a boolean", 400);
        }

        const hospital = await assignHospitalAdminService(
            id,
            adminUserId,
            { replace: body.replace === true }
        );

        return res.status(200).json({
            success: true,
            message: "Hospital administrator assigned successfully",
            hospital,
        });
    } catch (error) {
        next(error);
    }
};

export const getHospitalById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;

        const hospital = await getHospitalByIdService(id);

        if (!hospital) {
            throw new AppError("Hospital not found", 404);
        }

        return res.status(200).json({
            success: true,
            hospital,
        });
    } catch (error) {
        next(error);
    }
};

export const updateHospital = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;

        // Hospital admins may only update their own hospital.
        if (req.user?.role === "HOSPITAL_ADMIN") {
            const ownedHospital = await prisma.hospital.findFirst({
                where: {
                    id,
                    adminId: req.user.id,
                },
                select: { id: true },
            });

            if (!ownedHospital) {
                throw new AppError(
                    "You can only update your own hospital",
                    403
                );
            }
        }

        const data = updateHospitalSchema.parse(req.body);

        const hospital = await getHospitalByIdService(id);

        if (!hospital) {
            throw new AppError("Hospital not found", 404);
        }

        const updatedHospital = await updateHospitalService(id, data);

        return res.status(200).json({
            success: true,
            message: "Hospital updated successfully",
            hospital: updatedHospital,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteHospital = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;

        const hospital = await getHospitalByIdService(id);

        if (!hospital) {
            throw new AppError("Hospital not found", 404);
        }

        await deleteHospitalService(id);

        return res.status(200).json({
            success: true,
            message: "Hospital deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};
