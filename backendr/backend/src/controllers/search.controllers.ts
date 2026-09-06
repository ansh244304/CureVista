import { Request, Response } from "express";

import {

    searchHospitalByCityService,
    searchDoctorBySpecializationService,
    getDoctorsByHospitalService,
    getAppointmentsByUserService,
    getAppointmentsByDoctorService,
    getAppointmentsByStatusService,

} from "../services/search.services";

export const searchHospitalByCity = async (
    req: Request,
    res: Response
) => {

    try {

        const city = req.query.city as string;

        const hospitals = await searchHospitalByCityService(city);

        return res.status(200).json({

            success: true,

            count: hospitals.length,

            hospitals,

        });

    } catch (error: any) {

        return res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

export const searchDoctorBySpecialization = async (
    req: Request,
    res: Response
) => {

    try {

        const specialization = req.query.specialization as string;

        const doctors =
            await searchDoctorBySpecializationService(
                specialization
            );

        return res.status(200).json({

            success: true,

            count: doctors.length,

            doctors,

        });

    } catch (error: any) {

        return res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

export const getDoctorsByHospital = async (
    req: Request,
    res: Response
) => {

    try {

        const { id } = req.params;

        const doctors =
            await getDoctorsByHospitalService(id);

        return res.status(200).json({

            success: true,

            count: doctors.length,

            doctors,

        });

    } catch (error: any) {

        return res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

export const getAppointmentsByUser = async (
    req: Request,
    res: Response
) => {

    try {

        const { id } = req.params;

        const appointments =
            await getAppointmentsByUserService(id);

        return res.status(200).json({

            success: true,

            count: appointments.length,

            appointments,

        });

    } catch (error: any) {

        return res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

export const getAppointmentsByDoctor = async (
    req: Request,
    res: Response
) => {

    try {

        const { id } = req.params;

        const appointments =
            await getAppointmentsByDoctorService(id);

        return res.status(200).json({

            success: true,

            count: appointments.length,

            appointments,

        });

    } catch (error: any) {

        return res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

export const getAppointmentsByStatus = async (
    req: Request,
    res: Response
) => {

    try {

        const { status } = req.params;

        const appointments =
            await getAppointmentsByStatusService(status);

        return res.status(200).json({

            success: true,

            count: appointments.length,

            appointments,

        });

    } catch (error: any) {

        return res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};