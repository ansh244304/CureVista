"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProfileController = exports.getProfileController = void 0;
const profile_services_1 = require("../services/profile.services");
// ==========================================
// GET PROFILE
// ==========================================
const getProfileController = async (req, res, next) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        const profile = await (0, profile_services_1.getProfile)(req.user.id);
        return res.status(200).json({
            success: true,
            profile,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getProfileController = getProfileController;
// ==========================================
// UPDATE PROFILE
// ==========================================
const updateProfileController = async (req, res, next) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        const profile = await (0, profile_services_1.updateProfile)(req.user.id, req.body);
        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            profile,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateProfileController = updateProfileController;
