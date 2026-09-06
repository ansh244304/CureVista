"use strict";
// import { Response } from "express";
// import { prisma } from "../config/Prisma";
// import { AuthRequest } from "../middlewares/auth.middlewares";
// import { uploadImageService } from "../services/upload.services";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadImage = void 0;
const Prisma_1 = require("../config/Prisma");
const upload_services_1 = require("../services/upload.services");
// export const uploadImage = async (
//     req: AuthRequest,
//     res: Response
// ) => {
//     try {
//         if (!req.file) {
//             return res.status(400).json({
//                 success: false,
//                 message: "No image uploaded",
//             });
//         }
//         const result: any = await uploadImageService(
//             req.file,
//             "curevista"
//         );
//         // Save image URL in database
//         await prisma.user.update({
//             where: {
//                 id: req.user!.id,
//             },
//             data: {
//                 image: result.secure_url,
//             },
//         });
//         return res.status(200).json({
//             success: true,
//             message: "Image uploaded successfully",
//             imageUrl: result.secure_url,
//         });
//     } catch (error: any) {
//         return res.status(500).json({
//             success: false,
//             message: error.message,
//         });
//     }
// };
const uploadImage = async (req, res) => {
    try {
        console.log("FILE:", {
            fieldname: req.file?.fieldname,
            originalname: req.file?.originalname,
            mimetype: req.file?.mimetype,
            size: req.file?.size,
            hasBuffer: !!req.file?.buffer,
        });
        console.log("USER:", req.user?.id);
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No image uploaded",
            });
        }
        console.log("Starting Cloudinary upload...");
        const result = await (0, upload_services_1.uploadImageService)(req.file, "curevista");
        console.log("CLOUDINARY RESULT:", result);
        console.log("Saving image to Prisma...");
        await Prisma_1.prisma.user.update({
            where: {
                id: req.user.id,
            },
            data: {
                image: result.secure_url,
            },
        });
        console.log("Prisma image update successful");
        return res.status(200).json({
            success: true,
            message: "Image uploaded successfully",
            imageUrl: result.secure_url,
        });
    }
    catch (error) {
        console.error("========== UPLOAD ERROR ==========");
        console.error(error);
        console.error("MESSAGE:", error?.message);
        console.error("STACK:", error?.stack);
        console.error("==================================");
        return res.status(500).json({
            success: false,
            message: error?.message ||
                "Upload failed",
        });
    }
};
exports.uploadImage = uploadImage;
