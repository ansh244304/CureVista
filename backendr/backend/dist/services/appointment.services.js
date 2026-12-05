"use strict";
// src/services/appointment.services.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAppointmentService = exports.updateAppointmentService = exports.updateAppointmentQueueService = exports.getHospitalAppointmentsService = exports.getDoctorAppointmentsService = exports.getMyAppointmentsService = exports.getAppointmentByIdService = exports.getAllAppointmentsService = exports.createAppointmentService = void 0;
const Prisma_1 = require("../config/Prisma");
const email_services_1 = require("./email.services");
const AppError_1 = require("../utils/AppError");
// ==========================================
// CREATE APPOINTMENT
// ==========================================
const createAppointmentService = async (data, client = Prisma_1.prisma) => {
    // 1. Find patient/user
    const user = await client.user.findUnique({
        where: {
            id: data.userId,
        },
    });
    if (!user) {
        throw new Error("User not found");
    }
    // 2. Find doctor
    const doctor = await client.doctor.findUnique({
        where: {
            id: data.doctorId,
        },
        include: {
            availability: true,
            user: true,
        },
    });
    if (!doctor) {
        throw new Error("Doctor not found");
    }
    // 3. Convert date
    const appointmentDate = new Date(data.date);
    if (isNaN(appointmentDate.getTime())) {
        throw new Error("Invalid appointment date");
    }
    // 4. Cannot book in past
    if (appointmentDate < new Date()) {
        throw new Error("Cannot book appointment in the past");
    }
    // 5. Get day name
    const day = appointmentDate.toLocaleDateString("en-US", {
        weekday: "long",
    });
    // 6. Check doctor availability
    const availability = doctor.availability.find((item) => item.day === day);
    if (!availability) {
        throw new Error(`Doctor is not available on ${day}`);
    }
    // 7. Get time
    const appointmentTime = appointmentDate
        .toTimeString()
        .slice(0, 5);
    // 8. Check working hours
    if (appointmentTime <
        availability.startTime ||
        appointmentTime >=
            availability.endTime) {
        throw new Error(`Doctor is available from ${availability.startTime} to ${availability.endTime}`);
    }
    // 9. Check if already booked
    const alreadyBooked = await client.appointment.findFirst({
        where: {
            doctorId: data.doctorId,
            date: appointmentDate,
            status: {
                in: [
                    "PENDING",
                    "CONFIRMED",
                ],
            },
        },
    });
    if (alreadyBooked) {
        throw new Error("This time slot is already booked");
    }
    // 10. Create appointment
    const appointment = await client.appointment.create({
        data: {
            userId: data.userId,
            doctorId: data.doctorId,
            date: appointmentDate,
            // Doctor consultation fee
            appointmentFee: doctor.consultationFee,
            status: data.status || "PENDING",
            reason: data.reason,
            notes: data.notes,
        },
    });
    // 11. Send confirmation email
    try {
        await (0, email_services_1.sendAppointmentBookedEmail)(user.email, user.name, doctor.user.name, appointmentDate);
    }
    catch (error) {
        console.log("Appointment created but email failed:", error);
    }
    // 12. Return appointment
    return appointment;
};
exports.createAppointmentService = createAppointmentService;
// ==========================================
// GET ALL APPOINTMENTS
// ==========================================
const getAllAppointmentsService = async () => {
    return await Prisma_1.prisma.appointment.findMany({
        include: {
            // Patient
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                },
            },
            // Doctor
            doctor: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                },
            },
        },
        orderBy: {
            date: "asc",
        },
    });
};
exports.getAllAppointmentsService = getAllAppointmentsService;
// ==========================================
// GET APPOINTMENT BY ID
// ==========================================
const getAppointmentByIdService = async (id) => {
    return await Prisma_1.prisma.appointment.findUnique({
        where: {
            id,
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                },
            },
            doctor: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                },
            },
        },
    });
};
exports.getAppointmentByIdService = getAppointmentByIdService;
// ==========================================
// GET MY APPOINTMENTS - PATIENT
// ==========================================
const getMyAppointmentsService = async (userId) => {
    return await Prisma_1.prisma.appointment.findMany({
        where: {
            userId,
        },
        include: {
            doctor: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            image: true,
                        },
                    },
                },
            },
        },
        orderBy: {
            date: "asc",
        },
    });
};
exports.getMyAppointmentsService = getMyAppointmentsService;
// ==========================================
// GET DOCTOR APPOINTMENTS
// ==========================================
const getDoctorAppointmentsService = async (userId) => {
    return await Prisma_1.prisma.appointment.findMany({
        where: {
            doctor: {
                userId,
            },
        },
        include: {
            // Patient
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                },
            },
            // Doctor
            doctor: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                },
            },
            // Video session
            videoSession: true,
        },
        orderBy: {
            date: "asc",
        },
    });
};
exports.getDoctorAppointmentsService = getDoctorAppointmentsService;
// ==========================================
// GET HOSPITAL APPOINTMENTS
// ==========================================
const getHospitalAppointmentsService = async (hospitalId) => {
    return await Prisma_1.prisma.appointment.findMany({
        where: {
            doctor: {
                hospitalId,
            },
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                },
            },
            doctor: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                },
            },
            videoSession: true,
        },
        orderBy: {
            date: "asc",
        },
    });
};
exports.getHospitalAppointmentsService = getHospitalAppointmentsService;
// ==========================================
// UPDATE APPOINTMENT QUEUE
// ==========================================
const updateAppointmentQueueService = async (id, userId, data) => {
    const appointment = await Prisma_1.prisma.appointment.findUnique({
        where: { id },
        include: {
            doctor: {
                select: { userId: true },
            },
        },
    });
    if (!appointment) {
        throw new AppError_1.AppError("Appointment not found", 404);
    }
    if (appointment.doctor.userId !== userId) {
        throw new AppError_1.AppError("You can only update your own appointments", 403);
    }
    return await Prisma_1.prisma.appointment.update({
        where: { id },
        data,
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                },
            },
            doctor: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                },
            },
        },
    });
};
exports.updateAppointmentQueueService = updateAppointmentQueueService;
// ==========================================
// UPDATE APPOINTMENT
// ==========================================
const updateAppointmentService = async (id, data) => {
    return await Prisma_1.prisma.appointment.update({
        where: {
            id,
        },
        data: {
            ...data,
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                },
            },
            doctor: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                },
            },
            videoSession: true,
        },
    });
};
exports.updateAppointmentService = updateAppointmentService;
// ==========================================
// DELETE APPOINTMENT
// ==========================================
const deleteAppointmentService = async (id) => {
    return await Prisma_1.prisma.appointment.delete({
        where: {
            id,
        },
    });
};
exports.deleteAppointmentService = deleteAppointmentService;
