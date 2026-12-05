"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errorHandler = (err, req, res, next) => {
    console.error(err);
    if (err?.name === "ZodError") {
        return res.status(400).json({
            success: false,
            message: "Invalid request data",
            errors: err.errors,
        });
    }
    if (err?.code === "P2002") {
        return res.status(409).json({
            success: false,
            message: "This assignment already exists",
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
exports.errorHandler = errorHandler;
