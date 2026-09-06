"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkEmailVerified = void 0;
const Prisma_1 = require("../config/Prisma");
const checkEmailVerified = async (req, res, next) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required.",
            });
        }
        const user = await Prisma_1.prisma.user.findUnique({
            where: { email },
        });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }
        if (!user.emailVerified) {
            return res.status(403).json({
                success: false,
                message: "Please verify your email first.",
            });
        }
        next();
    }
    catch (error) {
        next(error);
    }
};
exports.checkEmailVerified = checkEmailVerified;
