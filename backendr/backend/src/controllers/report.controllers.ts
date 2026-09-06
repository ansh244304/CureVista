import { Response } from "express";

import { AuthRequest } from "../middlewares/auth.middlewares";

import { createReportSchema } from "../schemas/report.schema";

import { uploadPdfService } from "../services/upload.services";

import {
    createReportService,
    getMyReportsService,
    getReportByIdService,
    deleteReportService,
} from "../services/report.services";


export const createReport = async (
    req: AuthRequest,
    res: Response
) => {

    try {

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "PDF report is required",
            });
        }

        const data = createReportSchema.parse(
            req.body
        );

        // Upload PDF to Cloudinary
        const result = await uploadPdfService(
            req.file
        );

        // Save report in database
        const report = await createReportService(
            req.user.id,
            data.title,
            data.description,
            result.secure_url,
            req.file.originalname
        );

        return res.status(201).json({
            success: true,
            message: "Report uploaded successfully",
            report,
        });

    } catch (error: any) {

        return res.status(400).json({
            success: false,
            message: error.message,
        });

    }
};


export const getMyReports = async (
    req: AuthRequest,
    res: Response
) => {

    try {

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        const reports = await getMyReportsService(
            req.user.id
        );

        return res.status(200).json({
            success: true,
            count: reports.length,
            reports,
        });

    } catch (error: any) {

        return res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};


export const getReportById = async (
    req: AuthRequest,
    res: Response
) => {

    try {

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        const report = await getReportByIdService(
            req.params.id,
            req.user.id
        );

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found",
            });
        }

        return res.status(200).json({
            success: true,
            report,
        });

    } catch (error: any) {

        return res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};


export const deleteReport = async (
    req: AuthRequest,
    res: Response
) => {

    try {

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        await deleteReportService(
            req.params.id,
            req.user.id
        );

        return res.status(200).json({
            success: true,
            message: "Report deleted successfully",
        });

    } catch (error: any) {

        return res.status(400).json({
            success: false,
            message: error.message,
        });

    }
};