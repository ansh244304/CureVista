import { Request, Response, NextFunction } from "express";

import {
    createDoctorSchema,
    updateDoctorSchema,
} from "../schemas/doctor.schema";

import {
    createDoctorService,
    getAllDoctorsService,
    getDoctorByIdService,
    updateDoctorService,
    deleteDoctorService,
} from "../services/doctor.services";

import { AppError } from "../utils/AppError";

export const createDoctor = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const data = createDoctorSchema.parse(req.body);

        const doctor = await createDoctorService(data);

        return res.status(201).json({
            success: true,
            message: "Doctor created successfully",
            doctor,
        });

    } catch (error) {
        next(error);
    }
};

export const getAllDoctors = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const doctors = await getAllDoctorsService();

        return res.status(200).json({
            success: true,
            count: doctors.length,
            doctors,
        });

    } catch (error) {
        next(error);
    }
};

export const getDoctorById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;

        const doctor = await getDoctorByIdService(id);

        if (!doctor) {
            throw new AppError("Doctor not found", 404);
        }

        return res.status(200).json({
            success: true,
            doctor,
        });

    } catch (error) {
        next(error);
    }
};

export const updateDoctor = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;

        const data = updateDoctorSchema.parse(req.body);

        const doctor = await getDoctorByIdService(id);

        if (!doctor) {
            throw new AppError("Doctor not found", 404);
        }

        const updatedDoctor = await updateDoctorService(id, data);

        return res.status(200).json({
            success: true,
            message: "Doctor updated successfully",
            doctor: updatedDoctor,
        });

    } catch (error) {
        next(error);
    }
};

export const deleteDoctor = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;

        const doctor = await getDoctorByIdService(id);

        if (!doctor) {
            throw new AppError("Doctor not found", 404);
        }

        await deleteDoctorService(id);

        return res.status(200).json({
            success: true,
            message: "Doctor deleted successfully",
        });

    } catch (error) {
        next(error);
    }
};