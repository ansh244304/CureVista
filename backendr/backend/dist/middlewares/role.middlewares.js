"use strict";
// import { Response, NextFunction } from "express";
// import { Role } from "@prisma/client";
// import { AuthRequest } from "./auth.middlewares";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = void 0;
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "Access Denied",
            });
        }
        next();
    };
};
exports.authorize = authorize;
