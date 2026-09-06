"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyOtpController = exports.sendOtpController = void 0;
const auth_services_1 = require("../services/auth.services");
const sendOtpController = async (req, res, next) => {
    try {
        await (0, auth_services_1.sendOTP)(req.body.email);
        return res.status(200).json({
            success: true,
            message: "OTP sent successfully",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.sendOtpController = sendOtpController;
const verifyOtpController = async (req, res, next) => {
    try {
        const result = await (0, auth_services_1.verifyOTP)(req.body.email, req.body.otp);
        return res.status(200).json({
            success: true,
            ...result,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.verifyOtpController = verifyOtpController;
