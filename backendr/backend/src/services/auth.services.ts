import { Request, Response } from "express";
import { auth } from "../lib/auth";
import { prisma } from "../config/Prisma";
import { genOtp } from "../utils/otp";
import { transporter } from "../config/mail";
import path from "path";

export const getProfile = async (req: Request, res: Response) => {
  const headers = new Headers();

  for (const [key, value] of Object.entries(req.headers)) {
    if (typeof value === "string") {
      headers.set(key, value);
    } else if (Array.isArray(value)) {
      headers.set(key, value.join(","));
    }
  }

  const session = await auth.api.getSession({
    headers,
  });

  if (!session) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }

  return res.status(200).json({
    success: true,
    user: session.user,
  });
};

//////////////////////////////////////////////////////
// SEND OTP
//////////////////////////////////////////////////////

export const sendOTP = async (email: string) => {
  // Check user exists
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    throw new Error("User not found.");
  }

  // Already verified
  if (user.emailVerified) {
    throw new Error("Email is already verified.");
  }

  const otp = genOtp();

  // Remove previous OTP
  await prisma.emailOTP.deleteMany({
    where: {
      email,
    },
  });

  // Save new OTP
  await prisma.emailOTP.create({
    data: {
      email,
      otp,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL,
    to: email,
    subject: "CureVista Email Verification",

    html: `
      <div style="text-align:center;padding:30px;background:#f4f8fb">

          <img
            src="cid:curevistaLogo"
            width="220"
            style="margin-bottom:20px;" />

          <h2 style="color:#0F4C81;">
            Email Verification
          </h2>

          <p style="font-size:16px;color:#555;">
            Welcome to <strong style="color:#18B7A8;">CureVista</strong>
          </p>

          <div
            style="
              margin:30px auto;
              width:220px;
              background:#F0FFFC;
              border:2px dashed #18B7A8;
              border-radius:12px;
              padding:20px;
            "
          >
              <p style="margin:0;color:#777;">
                Verification Code
              </p>

              <h1
                style="
                  margin:10px 0;
                  font-size:40px;
                  letter-spacing:8px;
                  color:#0F4C81;
                "
              >
                ${otp}
              </h1>
          </div>

          <p style="color:#666;">
            This OTP is valid for <strong>5 minutes</strong>.
          </p>

      </div>
    `,

    attachments: [
      {
        filename: "logo.png",
        path: path.join(
          process.cwd(),
          "src",
          "image",
          "Gemini_Generated_Image_9j58ad9j58ad9j58.png"
        ),
        cid: "curevistaLogo",
      },
    ],
  });

  return {
    success: true,
    message: "OTP sent successfully.",
  };
};

//////////////////////////////////////////////////////
// VERIFY OTP
//////////////////////////////////////////////////////

export const verifyOTP = async (
  email: string,
  otp: string
) => {
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    throw new Error("User not found.");
  }

  if (user.emailVerified) {
    throw new Error("Email already verified.");
  }

  const record = await prisma.emailOTP.findFirst({
    where: {
      email,
      otp,
    },
  });

  if (!record) {
    throw new Error("Invalid OTP.");
  }

  if (record.expiresAt < new Date()) {
    await prisma.emailOTP.delete({
      where: {
        id: record.id,
      },
    });

    throw new Error("OTP has expired.");
  }

  await prisma.user.update({
    where: {
      email,
    },
    data: {
      emailVerified: true,
    },
  });

  await prisma.emailOTP.delete({
    where: {
      id: record.id,
    },
  });

  return {
    success: true,
    message: "Email verified successfully.",
  };
};