"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPatientDashboardSelf = exports.getPatientDashboard = exports.getDoctorDashboardSelf = exports.getDoctorDashboard = exports.getHospitalDashboard = exports.getAdminDashboard = void 0;
const Prisma_1 = require("../config/Prisma");
const dashboard_services_1 = require("../services/dashboard.services");
const getAdminDashboard = async (req, res, next) => {
    try {
        const dashboard = await (0, dashboard_services_1.getAdminDashboardService)();
        return res.status(200).json({
            success: true,
            dashboard,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAdminDashboard = getAdminDashboard;
const getHospitalDashboard = async (req, res, next) => {
    try {
        const hospital = await (0, dashboard_services_1.getHospitalByAdminService)(req.user.id);
        const dashboard = await (0, dashboard_services_1.getHospitalDashboardService)(hospital.id);
        return res.status(200).json({
            success: true,
            hospital,
            dashboard,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getHospitalDashboard = getHospitalDashboard;
const getDoctorDashboard = async (req, res, next) => {
    try {
        const { doctorId } = req.params;
        // A doctor may only view their own dashboard.
        const doctor = await Prisma_1.prisma.doctor.findUnique({
            where: { id: doctorId },
            select: { userId: true },
        });
        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            });
        }
        if (doctor.userId !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Access Denied",
            });
        }
        const dashboard = await (0, dashboard_services_1.getDoctorDashboardService)(doctorId);
        return res.status(200).json({
            success: true,
            dashboard,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getDoctorDashboard = getDoctorDashboard;
const getDoctorDashboardSelf = async (req, res, next) => {
    try {
        const dashboard = await (0, dashboard_services_1.getDoctorDashboardByUserService)(req.user.id);
        return res.status(200).json({
            success: true,
            dashboard,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getDoctorDashboardSelf = getDoctorDashboardSelf;
const getPatientDashboard = async (req, res, next) => {
    try {
        const { userId } = req.params;
        // A patient may only view their own dashboard.
        if (userId !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Access Denied",
            });
        }
        const dashboard = await (0, dashboard_services_1.getPatientDashboardService)(userId);
        return res.status(200).json({
            success: true,
            dashboard,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getPatientDashboard = getPatientDashboard;
const getPatientDashboardSelf = async (req, res, next) => {
    try {
        const dashboard = await (0, dashboard_services_1.getPatientDashboardService)(req.user.id);
        return res.status(200).json({
            success: true,
            dashboard,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getPatientDashboardSelf = getPatientDashboardSelf;
