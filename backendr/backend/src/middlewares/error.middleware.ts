import { NextFunction, Request, Response } from "express";

export const errorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {

    console.error(err);

    if (err?.name === "ZodError") {
        return res.status(400).json({
            success: false,
            message: "Invalid request data",
            errors: err.errors,
        });
    }

    if (err?.code === "P2002" || err?.code === "P2034") {
        return res.status(409).json({
            success: false,
            message: "This assignment conflicts with another request",
        });
    }

    if (err?.code === "P2025") {
        return res.status(404).json({
            success: false,
            message: "Resource not found",
        });
    }

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
};