"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const better_auth_1 = require("better-auth");
const prisma_1 = require("better-auth/adapters/prisma");
const client_1 = require("@prisma/client");
const mail_1 = require("../config/mail");
const path_1 = __importDefault(require("path"));
const prisma = new client_1.PrismaClient();
exports.auth = (0, better_auth_1.betterAuth)({
    database: (0, prisma_1.prismaAdapter)(prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true,
        // Enables POST /api/auth/forget-password and /api/auth/reset-password
        requireEmailVerification: false,
        resetPasswordTokenExpiresIn: 60 * 15, // 15 minutes
        sendResetPassword: async ({ user, url }) => {
            await mail_1.transporter.sendMail({
                from: process.env.EMAIL,
                to: user.email,
                subject: "Reset your CureVista password",
                html: `
        <div style="text-align:center;padding:30px;background:#f4f8fb">
            <img
              src="cid:curevistaLogo"
              width="220"
              style="margin-bottom:20px;" />

            <h2 style="color:#0F4C81;">Reset your password</h2>

            <p style="font-size:16px;color:#555;">
              We received a request to reset the password for your
              <strong style="color:#18B7A8;">CureVista</strong> account.
            </p>

            <a href="${url}"
              style="
                display:inline-block;
                margin:24px 0;
                padding:14px 28px;
                background:#18B7A8;
                color:#fff;
                text-decoration:none;
                border-radius:8px;
                font-weight:bold;
              ">
              Reset Password
            </a>

            <p style="color:#666;font-size:14px;">
              This link is valid for 15 minutes. If you didn't request this,
              you can safely ignore this email.
            </p>
        </div>
        `,
                attachments: [
                    {
                        filename: "logo.png",
                        path: path_1.default.join(process.cwd(), "src", "image", "Gemini_Generated_Image_9j58ad9j58ad9j58.png"),
                        cid: "curevistaLogo",
                    },
                ],
            });
        },
    },
    trustedOrigins: [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://192.168.29.94:5173",
    ],
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL,
});
