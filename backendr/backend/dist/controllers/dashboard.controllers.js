"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPatientDashboard = exports.getDoctorDashboard = exports.getAdminDashboard = void 0;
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
