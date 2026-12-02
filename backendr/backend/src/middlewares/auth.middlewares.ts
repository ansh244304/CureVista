// import { Request, Response, NextFunction } from "express";
// import { auth } from "../lib/auth";
// import { prisma } from "../config/Prisma";

// export interface AuthRequest extends Request {
//     user?: {
//         id: string;
//         role: string;
//         email: string;
//     };
// }

// export const authMiddleware = async (
//     req: AuthRequest,
//     res: Response,
//     next: NextFunction
// ) => {
//     try {
//         // Convert Express headers to Web Headers
//         const headers = new Headers();

//         Object.entries(req.headers).forEach(([key, value]) => {
//             if (typeof value === "string") {
//                 headers.set(key, value);
//             } else if (Array.isArray(value)) {
//                 headers.set(key, value.join(","));
//             }
//         });

//         const session = await auth.api.getSession({
//             headers,
//         });

//         if (!session) {
//             return res.status(401).json({
//                 success: false,
//                 message: "Unauthorized",
//             });
//         }

//         const user = await prisma.user.findUnique({
//             where: {
//                 id: session.user.id,
//             },
//         });

//         if (!user) {
//             return res.status(404).json({
//                 success: false,
//                 message: "User not found",
//             });
//         }

//         req.user = {
//             id: user.id,
//             role: user.role,
//             email: user.email,
//         };

//         next();
//     } catch (error: any) {
//         return res.status(401).json({
//             success: false,
//             message: error.message,
//         });
//     }
// };
import { Request, Response, NextFunction } from "express";
import { auth } from "../lib/auth";
import { prisma } from "../config/Prisma";

export interface AuthRequest extends Request {
  user?: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const headers = new Headers();

    for (const [key, value] of Object.entries(req.headers)) {
      if (typeof value === "string") {
        headers.set(key, value);
      } else if (Array.isArray(value)) {
        headers.set(key, value.join(", "));
      }
    }

    const session = await auth.api.getSession({
      headers,
    });

    if (!session?.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login.",
      });
    }

    const user = await prisma.user.findUnique({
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

  } catch (error) {

    console.error(
      "AUTH MIDDLEWARE ERROR:",
      error
    );

    return res.status(401).json({
      success: false,
      message: "Failed to get session",
    });
  }
};