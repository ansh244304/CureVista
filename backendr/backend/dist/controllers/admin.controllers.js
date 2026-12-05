"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeHospitalAdmin = exports.assignHospitalAdmin = exports.getAdminHospitals = exports.updateUserRole = exports.getAdminUsers = void 0;
const AppError_1 = require("../utils/AppError");
const admin_services_1 = require("../services/admin.services");
const hospital_services_1 = require("../services/hospital.services");
const getAdminUsers = async (req, res, next) => {
    try {
        const role = typeof req.query.role === "string"
            ? req.query.role
            : undefined;
        const users = await (0, admin_services_1.getAdminUsersService)(role);
        return res.status(200).json({
            success: true,
            count: users.length,
            users,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAdminUsers = getAdminUsers;
const updateUserRole = async (req, res, next) => {
    try {
        const { role } = req.body;
        if (!role) {
            throw new AppError_1.AppError("role is required", 400);
        }
        const user = await (0, admin_services_1.updateUserRoleService)(req.params.id, role);
        return res.status(200).json({
            success: true,
            message: "User role updated successfully",
            user,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateUserRole = updateUserRole;
const getAdminHospitals = async (req, res, next) => {
    try {
        const hospitals = await (0, hospital_services_1.getAllHospitalsWithAdminService)();
        return res.status(200).json({
            success: true,
            count: hospitals.length,
            hospitals,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAdminHospitals = getAdminHospitals;
const assignHospitalAdmin = async (req, res, next) => {
    try {
        const { hospitalId } = req.params;
        const body = req.body;
        const adminUserId = typeof body.adminUserId === "string"
            ? body.adminUserId
            : typeof body.userId === "string"
                ? body.userId
                : undefined;
        if (!adminUserId) {
            throw new AppError_1.AppError("adminUserId is required", 400);
        }
        if (body.replace !== undefined &&
            typeof body.replace !== "boolean") {
            throw new AppError_1.AppError("replace must be a boolean", 400);
        }
        const hospital = await (0, hospital_services_1.assignHospitalAdminService)(hospitalId, adminUserId, { replace: body.replace === true });
        return res.status(200).json({
            success: true,
            message: "Hospital administrator assigned successfully",
            hospital,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.assignHospitalAdmin = assignHospitalAdmin;
const removeHospitalAdmin = async (req, res, next) => {
    try {
        const { hospitalId } = req.params;
        const result = await (0, hospital_services_1.removeHospitalAdminService)(hospitalId);
        return res.status(200).json({
            success: true,
            message: "Hospital administrator removed successfully",
            hospital: result,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.removeHospitalAdmin = removeHospitalAdmin;
