"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteDoctor = exports.updateDoctor = exports.getDoctorById = exports.getAllDoctors = exports.createDoctor = void 0;
const doctor_schema_1 = require("../schemas/doctor.schema");
const doctor_services_1 = require("../services/doctor.services");
const AppError_1 = require("../utils/AppError");
const createDoctor = async (req, res, next) => {
    try {
        const data = doctor_schema_1.createDoctorSchema.parse(req.body);
        const doctor = await (0, doctor_services_1.createDoctorService)(data);
        return res.status(201).json({
            success: true,
            message: "Doctor created successfully",
            doctor,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.createDoctor = createDoctor;
const getAllDoctors = async (req, res, next) => {
    try {
        const doctors = await (0, doctor_services_1.getAllDoctorsService)();
        return res.status(200).json({
            success: true,
            count: doctors.length,
            doctors,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllDoctors = getAllDoctors;
const getDoctorById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const doctor = await (0, doctor_services_1.getDoctorByIdService)(id);
        if (!doctor) {
            throw new AppError_1.AppError("Doctor not found", 404);
        }
        return res.status(200).json({
            success: true,
            doctor,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getDoctorById = getDoctorById;
const updateDoctor = async (req, res, next) => {
    try {
        const { id } = req.params;
        const data = doctor_schema_1.updateDoctorSchema.parse(req.body);
        const doctor = await (0, doctor_services_1.getDoctorByIdService)(id);
        if (!doctor) {
            throw new AppError_1.AppError("Doctor not found", 404);
        }
        const updatedDoctor = await (0, doctor_services_1.updateDoctorService)(id, data);
        return res.status(200).json({
            success: true,
            message: "Doctor updated successfully",
            doctor: updatedDoctor,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateDoctor = updateDoctor;
const deleteDoctor = async (req, res, next) => {
    try {
        const { id } = req.params;
        const doctor = await (0, doctor_services_1.getDoctorByIdService)(id);
        if (!doctor) {
            throw new AppError_1.AppError("Doctor not found", 404);
        }
        await (0, doctor_services_1.deleteDoctorService)(id);
        return res.status(200).json({
            success: true,
            message: "Doctor deleted successfully",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteDoctor = deleteDoctor;
