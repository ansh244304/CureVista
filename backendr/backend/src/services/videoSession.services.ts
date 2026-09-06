import { prisma } from "../config/Prisma";

// ==========================================
// CREATE / GET VIDEO SESSION
// ==========================================

export const createVideoSessionService = async (
    appointmentId: string,
    userId: string
) => {

    // Find appointment with doctor
    const appointment =
        await prisma.appointment.findUnique({
            where: {
                id: appointmentId,
            },
            include: {
                doctor: true,
            },
        });

    if (!appointment) {
        throw new Error(
            "Appointment not found"
        );
    }

    // ======================================
    // CHECK USER ACCESS
    // ======================================

    const isPatient =
        appointment.userId === userId;

    const isDoctor =
        appointment.doctor.userId === userId;

    if (!isPatient && !isDoctor) {
        throw new Error(
            "You are not allowed to join this appointment"
        );
    }

    // ======================================
    // CHECK APPOINTMENT STATUS
    // ======================================

    if (
        appointment.status !== "CONFIRMED"
    ) {
        throw new Error(
            "Video consultation is only available for confirmed appointments"
        );
    }

    // ======================================
    // EXISTING SESSION
    // ======================================

    const existingSession =
        await prisma.videoSession.findUnique({
            where: {
                appointmentId,
            },
        });

    if (existingSession) {
        return existingSession;
    }

    // ======================================
    // CREATE SESSION
    // ======================================

    const roomId =
        `appointment-${appointmentId}`;

    const session =
        await prisma.videoSession.create({
            data: {
                appointmentId,
                roomId,
            },
        });

    return session;
};


// ==========================================
// GET VIDEO SESSION
// ==========================================

export const getVideoSessionService = async (
    appointmentId: string,
    userId: string
) => {

    const appointment =
        await prisma.appointment.findUnique({
            where: {
                id: appointmentId,
            },
            include: {
                doctor: true,
            },
        });

    if (!appointment) {
        throw new Error(
            "Appointment not found"
        );
    }

    // ======================================
    // CHECK ACCESS
    // ======================================

    const isPatient =
        appointment.userId === userId;

    const isDoctor =
        appointment.doctor.userId === userId;

    if (!isPatient && !isDoctor) {
        throw new Error(
            "You are not allowed to access this video session"
        );
    }

    // ======================================
    // CHECK STATUS
    // ======================================

    if (
        appointment.status !== "CONFIRMED"
    ) {
        throw new Error(
            "Appointment is not confirmed"
        );
    }

    // ======================================
    // GET SESSION
    // ======================================

    const session =
        await prisma.videoSession.findUnique({
            where: {
                appointmentId,
            },
        });

    if (!session) {
        throw new Error(
            "Video session not found"
        );
    }

    return session;
};