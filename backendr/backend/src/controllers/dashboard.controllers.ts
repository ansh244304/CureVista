import { Response, NextFunction } from "express";
import { AuthRequest } from "../middlewares/auth.middlewares";
import { prisma } from "../config/Prisma";

import {
    getAdminDashboardService,
    getDoctorDashboardService,
    getPatientDashboardService,
} from "../services/dashboard.services";

export const getAdminDashboard = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {

        const dashboard = await getAdminDashboardService();

        return res.status(200).json({
            success: true,
            dashboard,
        });

    } catch (error) {
        next(error);
    }
};

export const getDoctorDashboard = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {

        const { doctorId } = req.params;

        // A doctor may only view their own dashboard.
        const doctor = await prisma.doctor.findUnique({
            where: { id: doctorId },
            select: { userId: true },
        });

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            });
        }

        if (doctor.userId !== req.user!.id) {
            return res.status(403).json({
                success: false,
                message: "Access Denied",
            });
        }

        const dashboard = await getDoctorDashboardService(
            doctorId
        );

        return res.status(200).json({
            success: true,
            dashboard,
        });

    } catch (error) {
        next(error);
    }
};

export const getPatientDashboard = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {

        const { userId } = req.params;

        // A patient may only view their own dashboard.
        if (userId !== req.user!.id) {
            return res.status(403).json({
                success: false,
                message: "Access Denied",
            });
        }

        const dashboard = await getPatientDashboardService(
            userId
        );

        return res.status(200).json({
            success: true,
            dashboard,
        });

    } catch (error) {
        next(error);
    }
};