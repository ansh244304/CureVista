import { Response } from "express";

import { AuthRequest } from "../middlewares/auth.middlewares";

import {
    createVideoSessionService,
    getVideoSessionService,
} from "../services/videoSession.services";


// ==========================================
// CREATE VIDEO SESSION
// ==========================================

export const createVideoSession = async (
    req: AuthRequest,
    res: Response
) => {
    try {

        // Check login
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        const { appointmentId } = req.body;

        // Check appointment ID
        if (!appointmentId) {
            return res.status(400).json({
                success: false,
                message: "Appointment ID is required",
            });
        }

        // Create or get existing video session
        const session =
            await createVideoSessionService(
                appointmentId,
                req.user.id
            );

        return res.status(201).json({
            success: true,
            message: "Video session created successfully",
            session,
        });

    } catch (error: any) {

        console.error(
            "CREATE VIDEO SESSION ERROR:",
            error
        );

        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};


// ==========================================
// GET VIDEO SESSION
// ==========================================

export const getVideoSession = async (
    req: AuthRequest,
    res: Response
) => {
    try {

        // Check login
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        const { appointmentId } =
            req.params;

        if (!appointmentId) {
            return res.status(400).json({
                success: false,
                message: "Appointment ID is required",
            });
        }

        const session =
            await getVideoSessionService(
                appointmentId,
                req.user.id
            );

        return res.status(200).json({
            success: true,
            session,
        });

    } catch (error: any) {

        console.error(
            "GET VIDEO SESSION ERROR:",
            error
        );

        return res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};