"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAppointmentsByStatus = exports.getAppointmentsByDoctor = exports.getAppointmentsByUser = exports.getDoctorsByHospital = exports.searchDoctorBySpecialization = exports.searchHospitalByCity = void 0;
const search_services_1 = require("../services/search.services");
const searchHospitalByCity = async (req, res) => {
    try {
        const city = req.query.city;
        const hospitals = await (0, search_services_1.searchHospitalByCityService)(city);
        return res.status(200).json({
            success: true,
            count: hospitals.length,
            hospitals,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.searchHospitalByCity = searchHospitalByCity;
const searchDoctorBySpecialization = async (req, res) => {
    try {
        const specialization = req.query.specialization;
        const doctors = await (0, search_services_1.searchDoctorBySpecializationService)(specialization);
        return res.status(200).json({
            success: true,
            count: doctors.length,
            doctors,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.searchDoctorBySpecialization = searchDoctorBySpecialization;
const getDoctorsByHospital = async (req, res) => {
    try {
        const { id } = req.params;
        const doctors = await (0, search_services_1.getDoctorsByHospitalService)(id);
        return res.status(200).json({
            success: true,
            count: doctors.length,
            doctors,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.getDoctorsByHospital = getDoctorsByHospital;
const getAppointmentsByUser = async (req, res) => {
    try {
        const { id } = req.params;
        const appointments = await (0, search_services_1.getAppointmentsByUserService)(id);
        return res.status(200).json({
            success: true,
            count: appointments.length,
            appointments,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.getAppointmentsByUser = getAppointmentsByUser;
const getAppointmentsByDoctor = async (req, res) => {
    try {
        const { id } = req.params;
        const appointments = await (0, search_services_1.getAppointmentsByDoctorService)(id);
        return res.status(200).json({
            success: true,
            count: appointments.length,
            appointments,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.getAppointmentsByDoctor = getAppointmentsByDoctor;
const getAppointmentsByStatus = async (req, res) => {
    try {
        const { status } = req.params;
        const appointments = await (0, search_services_1.getAppointmentsByStatusService)(status);
        return res.status(200).json({
            success: true,
            count: appointments.length,
            appointments,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.getAppointmentsByStatus = getAppointmentsByStatus;
