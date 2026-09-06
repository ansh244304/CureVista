// src/controllers/appointment.controllers.ts

import {
  Request,
  Response,
  NextFunction,
} from "express";

import {
  createAppointmentSchema,
  updateAppointmentSchema,
} from "../schemas/appointment.schema";

import {
  getAllAppointmentsService,
  getAppointmentByIdService,
  createAppointmentService,
  updateAppointmentService,
  deleteAppointmentService,
  getMyAppointmentsService,
  getDoctorAppointmentsService,
} from "../services/appointment.services";

import { AppError } from "../utils/AppError";

import { prisma } from "../config/Prisma";

import { AuthRequest } from "../middlewares/auth.middlewares";


// ==========================================
// CREATE APPOINTMENT
// PATIENT
// ==========================================

export const createAppointment = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {

    const data =
      createAppointmentSchema.parse(
        req.body
      );


    // Check logged-in user
    if (!req.user?.id) {
      throw new AppError(
        "Unauthorized",
        401
      );
    }


    // Find doctor
    const doctor =
      await prisma.doctor.findUnique({
        where: {
          id: data.doctorId,
        },
      });


    if (!doctor) {
      throw new AppError(
        "Doctor not found",
        404
      );
    }


    // Create appointment
    const appointment =
      await createAppointmentService({

        ...data,

        userId:
          req.user.id,

        appointmentFee:
          doctor.consultationFee,

      });


    return res.status(201).json({

      success: true,

      message:
        "Appointment booked successfully",

      appointment,

    });

  } catch (error) {

    next(error);

  }
};


// ==========================================
// GET DOCTORS BY HOSPITAL
// ==========================================

export const getDoctorsByHospital = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {

    const { hospitalId } =
      req.params;


    const doctors =
      await prisma.doctor.findMany({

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

  } catch (error) {

    next(error);

  }
};


// ==========================================
// GET ALL APPOINTMENTS
// ADMIN + DOCTOR
// ==========================================

export const getAllAppointments = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {

    const appointments =
      await getAllAppointmentsService();


    return res.status(200).json({

      success: true,

      count:
        appointments.length,

      appointments,

    });

  } catch (error) {

    next(error);

  }
};


// ==========================================
// GET APPOINTMENT BY ID
// ==========================================

export const getAppointmentById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {

    const { id } =
      req.params;


    const appointment =
      await getAppointmentByIdService(
        id
      );


    if (!appointment) {

      throw new AppError(
        "Appointment not found",
        404
      );

    }


    return res.status(200).json({

      success: true,

      appointment,

    });

  } catch (error) {

    next(error);

  }
};


// ==========================================
// UPDATE APPOINTMENT
// ==========================================

export const updateAppointment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {

    const { id } =
      req.params;


    // Validate request
    const data =
      updateAppointmentSchema.parse(
        req.body
      );


    // Check appointment exists
    const appointment =
      await getAppointmentByIdService(
        id
      );


    if (!appointment) {

      throw new AppError(
        "Appointment not found",
        404
      );

    }


    // Update appointment
    const updatedAppointment =
      await updateAppointmentService(
        id,
        data
      );


    return res.status(200).json({

      success: true,

      message:
        "Appointment updated successfully",

      appointment:
        updatedAppointment,

    });

  } catch (error) {

    next(error);

  }
};


// ==========================================
// DELETE APPOINTMENT
// ==========================================

export const deleteAppointment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {

    const { id } =
      req.params;


    // Check appointment exists
    const appointment =
      await getAppointmentByIdService(
        id
      );


    if (!appointment) {

      throw new AppError(
        "Appointment not found",
        404
      );

    }


    // Delete appointment
    await deleteAppointmentService(
      id
    );


    return res.status(200).json({

      success: true,

      message:
        "Appointment deleted successfully",

    });

  } catch (error) {

    next(error);

  }
};


// ==========================================
// GET MY APPOINTMENTS
// PATIENT
// ==========================================

export const getMyAppointments = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {

    if (!req.user?.id) {

      throw new AppError(
        "Unauthorized",
        401
      );

    }


    const appointments =
      await getMyAppointmentsService(
        req.user.id
      );


    return res.status(200).json({

      success: true,

      count:
        appointments.length,

      appointments,

    });

  } catch (error) {

    next(error);

  }
};


// ==========================================
// GET DOCTOR APPOINTMENTS
// DOCTOR
// ==========================================

export const getDoctorAppointments = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {

    if (!req.user?.id) {

      throw new AppError(
        "Unauthorized",
        401
      );

    }


    const appointments =
      await getDoctorAppointmentsService(
        req.user.id
      );


    return res.status(200).json({

      success: true,

      count:
        appointments.length,

      appointments,

    });

  } catch (error) {

    next(error);

  }
};