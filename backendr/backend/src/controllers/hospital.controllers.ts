import { Request, Response, NextFunction } from "express";

import {
    createHospitalSchema,
    updateHospitalSchema,
} from "../schemas/hospital.schema";

import {
    createHospitalService,
    getAllHospitalsService,
    getHospitalByIdService,
    updateHospitalService,
    deleteHospitalService,
} from "../services/hospital.services";

import { AppError } from "../utils/AppError";

export const createHospital = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const data = createHospitalSchema.parse(req.body);

        const hospital = await createHospitalService(data);

        return res.status(201).json({
            success: true,
            message: "Hospital created successfully",
            hospital,
        });
    } catch (error) {
        next(error);
    }
};

export const getAllHospitals = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const hospitals = await getAllHospitalsService();

        return res.status(200).json({
            success: true,
            count: hospitals.length,
            hospitals,
        });
    } catch (error) {
        next(error);
    }
};

export const getHospitalById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;

        const hospital = await getHospitalByIdService(id);

        if (!hospital) {
            throw new AppError("Hospital not found", 404);
        }

        return res.status(200).json({
            success: true,
            hospital,
        });
    } catch (error) {
        next(error);
    }
};

export const updateHospital = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;

        const data = updateHospitalSchema.parse(req.body);

        const hospital = await getHospitalByIdService(id);

        if (!hospital) {
            throw new AppError("Hospital not found", 404);
        }

        const updatedHospital = await updateHospitalService(id, data);

        return res.status(200).json({
            success: true,
            message: "Hospital updated successfully",
            hospital: updatedHospital,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteHospital = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;

        const hospital = await getHospitalByIdService(id);

        if (!hospital) {
            throw new AppError("Hospital not found", 404);
        }

        await deleteHospitalService(id);

        return res.status(200).json({
            success: true,
            message: "Hospital deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};