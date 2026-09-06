"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteHospital = exports.updateHospital = exports.getHospitalById = exports.getAllHospitals = exports.createHospital = void 0;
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
