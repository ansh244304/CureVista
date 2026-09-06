import { Request, Response, NextFunction } from "express";
import { sendOTP, verifyOTP } from "../services/auth.services";

export const sendOtpController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        await sendOTP(req.body.email);

        return res.status(200).json({
            success: true,
            message: "OTP sent successfully",
        });
    } catch (error) {
        next(error);
    }
};

export const verifyOtpController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const result = await verifyOTP(
            req.body.email,
            req.body.otp
        );

        return res.status(200).json({
            success: true,
            ...result,
        });
    } catch (error) {
        next(error);
    }
};