"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getVideoSession = exports.createVideoSession = void 0;
const videoSession_services_1 = require("../services/videoSession.services");
// ==========================================
// CREATE VIDEO SESSION
// ==========================================
const createVideoSession = async (req, res) => {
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
        const session = await (0, videoSession_services_1.createVideoSessionService)(appointmentId, req.user.id);
        return res.status(201).json({
            success: true,
            message: "Video session created successfully",
            session,
        });
    }
    catch (error) {
        console.error("CREATE VIDEO SESSION ERROR:", error);
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
exports.createVideoSession = createVideoSession;
// ==========================================
// GET VIDEO SESSION
// ==========================================
const getVideoSession = async (req, res) => {
    try {
        // Check login
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        const { appointmentId } = req.params;
        if (!appointmentId) {
            return res.status(400).json({
                success: false,
                message: "Appointment ID is required",
            });
        }
        const session = await (0, videoSession_services_1.getVideoSessionService)(appointmentId, req.user.id);
        return res.status(200).json({
            success: true,
            session,
        });
    }
    catch (error) {
        console.error("GET VIDEO SESSION ERROR:", error);
        return res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};
exports.getVideoSession = getVideoSession;
