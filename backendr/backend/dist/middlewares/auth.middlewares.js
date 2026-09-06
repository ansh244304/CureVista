"use strict";
// import { Request, Response, NextFunction } from "express";
// import { auth } from "../lib/auth";
// import { prisma } from "../config/Prisma";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const auth_1 = require("../lib/auth");
const Prisma_1 = require("../config/Prisma");
const authMiddleware = async (req, res, next) => {
    try {
        const session = await auth_1.auth.api.getSession({
            headers: req.headers,
        });
        if (!session?.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized. Please login.",
            });
        }
        const user = await Prisma_1.prisma.user.findUnique({
            where: {
                id: session.user.id,
            },
        });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found.",
            });
        }
        req.user = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        };
        next();
    }
    catch (error) {
        console.error("AUTH MIDDLEWARE ERROR:", error);
        return res.status(401).json({
            success: false,
            message: "Failed to get session",
        });
    }
};
exports.authMiddleware = authMiddleware;
