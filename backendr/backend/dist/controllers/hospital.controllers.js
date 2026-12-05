"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteHospital = exports.updateHospital = exports.getHospitalById = exports.assignHospitalAdmin = exports.getMyHospital = exports.getAllHospitals = exports.createHospital = void 0;
const Prisma_1 = require("../config/Prisma");
const hospital_schema_1 = require("../schemas/hospital.schema");
const hospital_services_1 = require("../services/hospital.services");
const AppError_1 = require("../utils/AppError");
const createHospital = async (req, res, next) => {
    try {
        const data = hospital_schema_1.createHospitalSchema.parse(req.body);
        const hospital = await (0, hospital_services_1.createHospitalService)(data);
        return res.status(201).json({
            success: true,
            message: "Hospital created successfully",
            hospital,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.createHospital = createHospital;
const getAllHospitals = async (req, res, next) => {
    try {
        const hospitals = await (0, hospital_services_1.getAllHospitalsService)();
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
exports.getAllHospitals = getAllHospitals;
const getMyHospital = async (req, res, next) => {
    try {
        const hospital = await (0, hospital_services_1.getMyHospitalService)(req.user.id);
        return res.status(200).json({
            success: true,
            hospital,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getMyHospital = getMyHospital;
const assignHospitalAdmin = async (req, res, next) => {
    try {
        const { id } = req.params;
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
        const hospital = await (0, hospital_services_1.assignHospitalAdminService)(id, adminUserId, { replace: body.replace === true });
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
const getHospitalById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const hospital = await (0, hospital_services_1.getHospitalByIdService)(id);
        if (!hospital) {
            throw new AppError_1.AppError("Hospital not found", 404);
        }
        return res.status(200).json({
            success: true,
            hospital,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getHospitalById = getHospitalById;
const updateHospital = async (req, res, next) => {
    try {
        const { id } = req.params;
        // Hospital admins may only update their own hospital.
        if (req.user?.role === "HOSPITAL_ADMIN") {
            const ownedHospital = await Prisma_1.prisma.hospital.findFirst({
                where: {
                    id,
                    adminId: req.user.id,
                },
                select: { id: true },
            });
            if (!ownedHospital) {
                throw new AppError_1.AppError("You can only update your own hospital", 403);
            }
        }
        const data = hospital_schema_1.updateHospitalSchema.parse(req.body);
        const hospital = await (0, hospital_services_1.getHospitalByIdService)(id);
        if (!hospital) {
            throw new AppError_1.AppError("Hospital not found", 404);
        }
        const updatedHospital = await (0, hospital_services_1.updateHospitalService)(id, data);
        return res.status(200).json({
            success: true,
            message: "Hospital updated successfully",
            hospital: updatedHospital,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateHospital = updateHospital;
const deleteHospital = async (req, res, next) => {
    try {
        const { id } = req.params;
        const hospital = await (0, hospital_services_1.getHospitalByIdService)(id);
        if (!hospital) {
            throw new AppError_1.AppError("Hospital not found", 404);
        }
        await (0, hospital_services_1.deleteHospitalService)(id);
        return res.status(200).json({
            success: true,
            message: "Hospital deleted successfully",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteHospital = deleteHospital;
