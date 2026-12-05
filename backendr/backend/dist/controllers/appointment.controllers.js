"use strict";
// src/controllers/appointment.controllers.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAppointmentQueue = exports.getHospitalAppointments = exports.getDoctorAppointments = exports.getMyAppointments = exports.deleteAppointment = exports.updateAppointment = exports.getAppointmentById = exports.getAllAppointments = exports.getDoctorsByHospital = exports.createAppointment = void 0;
const appointment_schema_1 = require("../schemas/appointment.schema");
const appointment_services_1 = require("../services/appointment.services");
const AppError_1 = require("../utils/AppError");
const hospital_services_1 = require("../services/hospital.services");
const Prisma_1 = require("../config/Prisma");
// ==========================================
// CREATE APPOINTMENT
// PATIENT
// ==========================================
const createAppointment = async (req, res, next) => {
    try {
        const data = appointment_schema_1.createAppointmentSchema.parse(req.body);
        // Check logged-in user
        if (!req.user?.id) {
            throw new AppError_1.AppError("Unauthorized", 401);
        }
        // Find doctor
        const doctor = await Prisma_1.prisma.doctor.findUnique({
            where: {
                id: data.doctorId,
            },
        });
        if (!doctor) {
            throw new AppError_1.AppError("Doctor not found", 404);
        }
        // Create appointment
        const appointment = await (0, appointment_services_1.createAppointmentService)({
            ...data,
            userId: req.user.id,
            appointmentFee: doctor.consultationFee,
        });
        return res.status(201).json({
            success: true,
            message: "Appointment booked successfully",
            appointment,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.createAppointment = createAppointment;
// ==========================================
// GET DOCTORS BY HOSPITAL
// ==========================================
const getDoctorsByHospital = async (req, res, next) => {
    try {
        const { hospitalId } = req.params;
        const doctors = await Prisma_1.prisma.doctor.findMany({
            where: {
                hospitalId,
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        });
        return res.status(200).json({
            success: true,
            doctors,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getDoctorsByHospital = getDoctorsByHospital;
// ==========================================
// GET ALL APPOINTMENTS
// ADMIN + DOCTOR
// ==========================================
const getAllAppointments = async (req, res, next) => {
    try {
        const appointments = await (0, appointment_services_1.getAllAppointmentsService)();
        return res.status(200).json({
            success: true,
            count: appointments.length,
            appointments,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllAppointments = getAllAppointments;
// ==========================================
// GET APPOINTMENT BY ID
// ==========================================
const getAppointmentById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const appointment = await (0, appointment_services_1.getAppointmentByIdService)(id);
        if (!appointment) {
            throw new AppError_1.AppError("Appointment not found", 404);
        }
        return res.status(200).json({
            success: true,
            appointment,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAppointmentById = getAppointmentById;
// ==========================================
// UPDATE APPOINTMENT
// ==========================================
const updateAppointment = async (req, res, next) => {
    try {
        const { id } = req.params;
        // Validate request
        const data = appointment_schema_1.updateAppointmentSchema.parse(req.body);
        // Check appointment exists
        const appointment = await (0, appointment_services_1.getAppointmentByIdService)(id);
        if (!appointment) {
            throw new AppError_1.AppError("Appointment not found", 404);
        }
        // Update appointment
        const updatedAppointment = await (0, appointment_services_1.updateAppointmentService)(id, data);
        return res.status(200).json({
            success: true,
            message: "Appointment updated successfully",
            appointment: updatedAppointment,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateAppointment = updateAppointment;
// ==========================================
// DELETE APPOINTMENT
// ==========================================
const deleteAppointment = async (req, res, next) => {
    try {
        const { id } = req.params;
        // Check appointment exists
        const appointment = await (0, appointment_services_1.getAppointmentByIdService)(id);
        if (!appointment) {
            throw new AppError_1.AppError("Appointment not found", 404);
        }
        // Delete appointment
        await (0, appointment_services_1.deleteAppointmentService)(id);
        return res.status(200).json({
            success: true,
            message: "Appointment deleted successfully",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteAppointment = deleteAppointment;
// ==========================================
// GET MY APPOINTMENTS
// PATIENT
// ==========================================
const getMyAppointments = async (req, res, next) => {
    try {
        if (!req.user?.id) {
            throw new AppError_1.AppError("Unauthorized", 401);
        }
        const appointments = await (0, appointment_services_1.getMyAppointmentsService)(req.user.id);
        return res.status(200).json({
            success: true,
            count: appointments.length,
            appointments,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getMyAppointments = getMyAppointments;
// ==========================================
// GET DOCTOR APPOINTMENTS
// DOCTOR
// ==========================================
const getDoctorAppointments = async (req, res, next) => {
    try {
        if (!req.user?.id) {
            throw new AppError_1.AppError("Unauthorized", 401);
        }
        const appointments = await (0, appointment_services_1.getDoctorAppointmentsService)(req.user.id);
        return res.status(200).json({
            success: true,
            count: appointments.length,
            appointments,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getDoctorAppointments = getDoctorAppointments;
// ==========================================
// GET HOSPITAL APPOINTMENTS
// HOSPITAL ADMIN
// ==========================================
const getHospitalAppointments = async (req, res, next) => {
    try {
        if (!req.user?.id) {
            throw new AppError_1.AppError("Unauthorized", 401);
        }
        const hospitalId = await (0, hospital_services_1.getAssignedHospitalIdService)(req.user.id);
        const appointments = await (0, appointment_services_1.getHospitalAppointmentsService)(hospitalId);
        return res.status(200).json({
            success: true,
            count: appointments.length,
            appointments,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getHospitalAppointments = getHospitalAppointments;
// ==========================================
// UPDATE APPOINTMENT QUEUE
// DOCTOR
// ==========================================
const updateAppointmentQueue = async (req, res, next) => {
    try {
        if (!req.user?.id) {
            throw new AppError_1.AppError("Unauthorized", 401);
        }
        const { queueNumber, queueStatus } = req.body;
        const data = {};
        if (queueNumber !== undefined) {
            if (queueNumber !== null &&
                (!Number.isInteger(queueNumber) ||
                    queueNumber < 1)) {
                throw new AppError_1.AppError("Queue number must be a positive integer", 400);
            }
            data.queueNumber = queueNumber;
        }
        if (queueStatus !== undefined) {
            const allowedStatuses = [
                "WAITING",
                "IN_PROGRESS",
                "COMPLETED",
                "CANCELLED",
            ];
            if (!allowedStatuses.includes(queueStatus)) {
                throw new AppError_1.AppError("Invalid queue status", 400);
            }
            data.queueStatus = queueStatus;
        }
        if (data.queueNumber === undefined &&
            data.queueStatus === undefined) {
            throw new AppError_1.AppError("queueNumber or queueStatus is required", 400);
        }
        const appointment = await (0, appointment_services_1.updateAppointmentQueueService)(req.params.id, req.user.id, data);
        return res.status(200).json({
            success: true,
            message: "Appointment queue updated successfully",
            appointment,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateAppointmentQueue = updateAppointmentQueue;
