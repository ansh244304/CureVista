// import { Response, NextFunction } from "express";
// import { Role } from "@prisma/client";
// import { AuthRequest } from "./auth.middlewares";

// export const authorize = (...roles: Role[]) => {
//     return (
//         req: AuthRequest,
//         res: Response,
//         next: NextFunction
//     ) => {

//         if (!req.user) {
//             return res.status(401).json({
//                 success: false,
//                 message: "Unauthorized",
//             });
//         }

//         if (!roles.includes(req.user.role as Role)) {
//             return res.status(403).json({
//                 success: false,
//                 message: "Access Denied",
//             });
//         }

//         next();
//     };
// };
import { Response, NextFunction } from "express";
import { Role } from "@prisma/client";
import { AuthRequest } from "./auth.middlewares";

export const authorize = (...roles: Role[]) => {

    return (
        req: AuthRequest,
        res: Response,
        next: NextFunction
    ) => {

        console.log("========== ROLE CHECK ==========");
        console.log("USER:", req.user);
        console.log("USER ID:", req.user?.id);
        console.log("USER ROLE:", req.user?.role);
        console.log("ALLOWED:", roles);
        console.log("================================");

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        if (!roles.includes(req.user.role as Role)) {
            return res.status(403).json({
                success: false,
                message: "Access Denied",
            });
        }

        next();
    };
};