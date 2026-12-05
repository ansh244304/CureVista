"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const better_auth_1 = require("better-auth");
const prisma_1 = require("better-auth/adapters/prisma");
const mail_1 = require("../config/mail");
const Prisma_1 = require("../config/Prisma");
exports.auth = (0, better_auth_1.betterAuth)({
    database: (0, prisma_1.prismaAdapter)(Prisma_1.prisma, {
        provider: "postgresql",
    }),
    user: {
        additionalFields: {
            role: {
                type: "string",
                required: false,
                defaultValue: "PATIENT",
                input: false,
            },
        },
    },
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: false,
        resetPasswordTokenExpiresIn: 60 * 15,
        sendResetPassword: async ({ user, url }) => {
            try {
                await mail_1.transporter.sendMail({
                    from: `"CureVista" <${process.env.EMAIL}>`,
                    to: user.email,
                    subject: "CureVista - Reset Your Password",
                    html: `
            <div style="
              max-width: 500px;
              margin: 40px auto;
              padding: 30px;
              font-family: Arial, sans-serif;
              text-align: center;
              background: #ffffff;
              border-radius: 12px;
            ">

              <h1 style="color: #18B7A8;">
                CureVista
              </h1>

              <h2 style="color: #0F4C81;">
                Reset Your Password
              </h2>

              <p>
                Hello <strong>${user.name}</strong>,
              </p>

              <p>
                We received a request to reset your CureVista password.
              </p>

              <a
                href="${url}"
                style="
                  display: inline-block;
                  margin: 20px 0;
                  padding: 12px 24px;
                  background: #18B7A8;
                  color: white;
                  text-decoration: none;
                  border-radius: 8px;
                  font-weight: bold;
                "
              >
                Reset Password
              </a>

              <p style="color: #777;">
                This link expires in 15 minutes.
              </p>

              <p style="color: #777;">
                If you did not request this, you can ignore this email.
              </p>

              <hr />

              <p style="color: #999; font-size: 13px;">
                © ${new Date().getFullYear()} CureVista
              </p>

            </div>
          `,
                });
                console.log("Password reset email sent");
            }
            catch (error) {
                console.error("Password reset email failed:", error);
                throw error;
            }
        },
    },
    trustedOrigins: [
        "http://localhost:5173",
        "http://localhost:3000",
        "http://192.168.29.94:5173",
    ],
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL,
});
