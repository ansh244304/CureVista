import { Response, NextFunction } from "express";
import { Role } from "@prisma/client";

import { AuthRequest } from "../middlewares/auth.middlewares";
import { AppError } from "../utils/AppError";
import {
    getAdminUsersService,
    updateUserRoleService,
} from "../services/admin.services";
import {
    assignHospitalAdminService,
    getAllHospitalsWithAdminService,
    removeHospitalAdminService,
} from "../services/hospital.services";

export const getAdminUsers = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {

        const role =
            typeof req.query.role === "string"
                ? req.query.role
                : undefined;

        const users = await getAdminUsersService(role);

        return res.status(200).json({
            success: true,
            count: users.length,
            users,
        });

    } catch (error) {
        next(error);
    }
};

export const updateUserRole = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {

        const { role } = req.body as { role?: Role };

        if (!role) {
            throw new AppError("role is required", 400);
        }

        const user = await updateUserRoleService(
            req.params.id,
            role
        );

        return res.status(200).json({
            success: true,
            message: "User role updated successfully",
            user,
        });

    } catch (error) {
        next(error);
    }
};

export const getAdminHospitals = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {

        const hospitals =
            await getAllHospitalsWithAdminService();

        return res.status(200).json({
            success: true,
            count: hospitals.length,
            hospitals,
        });

    } catch (error) {
        next(error);
    }
};

export const assignHospitalAdmin = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {

        const { hospitalId } = req.params;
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
            hospitalId,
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

export const removeHospitalAdmin = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {

        const { hospitalId } = req.params;

        const result = await removeHospitalAdminService(
            hospitalId
        );

        return res.status(200).json({
            success: true,
            message: "Hospital administrator removed successfully",
            hospital: result,
        });

    } catch (error) {
        next(error);
    }
};
