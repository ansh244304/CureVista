"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteReport = exports.getReportById = exports.getMyReports = exports.createReport = void 0;
const report_schema_1 = require("../schemas/report.schema");
const upload_services_1 = require("../services/upload.services");
const report_services_1 = require("../services/report.services");
const createReport = async (req, res) => {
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
        const data = report_schema_1.createReportSchema.parse(req.body);
        // Upload PDF to Cloudinary
        const result = await (0, upload_services_1.uploadPdfService)(req.file);
        // Save report in database
        const report = await (0, report_services_1.createReportService)(req.user.id, data.title, data.description, result.secure_url, req.file.originalname);
        return res.status(201).json({
            success: true,
            message: "Report uploaded successfully",
            report,
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
exports.createReport = createReport;
const getMyReports = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        const reports = await (0, report_services_1.getMyReportsService)(req.user.id);
        return res.status(200).json({
            success: true,
            count: reports.length,
            reports,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.getMyReports = getMyReports;
const getReportById = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        const report = await (0, report_services_1.getReportByIdService)(req.params.id, req.user.id);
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
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.getReportById = getReportById;
const deleteReport = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        await (0, report_services_1.deleteReportService)(req.params.id, req.user.id);
        return res.status(200).json({
            success: true,
            message: "Report deleted successfully",
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
exports.deleteReport = deleteReport;
