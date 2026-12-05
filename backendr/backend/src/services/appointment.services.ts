// src/services/appointment.services.ts

import { prisma } from "../config/Prisma";
import { Prisma, QueueStatus } from "@prisma/client";
import { sendAppointmentBookedEmail } from "./email.services";
import { AppError } from "../utils/AppError";


// ==========================================
// CREATE APPOINTMENT
// ==========================================

export const createAppointmentService = async (
    data: any,
    client: Prisma.TransactionClient | typeof prisma = prisma
) => {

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

    const appointmentDate =
        new Date(data.date);

    if (
        isNaN(
            appointmentDate.getTime()
        )
    ) {
        throw new Error(
            "Invalid appointment date"
        );
    }


    // 4. Cannot book in past

    if (
        appointmentDate < new Date()
    ) {
        throw new Error(
            "Cannot book appointment in the past"
        );
    }


    // 5. Get day name

    const day =
        appointmentDate.toLocaleDateString(
            "en-US",
            {
                weekday: "long",
            }
        );


    // 6. Check doctor availability

    const availability =
        doctor.availability.find(
            (
                item: {
                    day: string;
                }
            ) =>
                item.day === day
        );

    if (!availability) {
        throw new Error(
            `Doctor is not available on ${day}`
        );
    }


    // 7. Get time

    const appointmentTime =
        appointmentDate
            .toTimeString()
            .slice(0, 5);


    // 8. Check working hours

    if (
        appointmentTime <
            availability.startTime ||
        appointmentTime >=
            availability.endTime
    ) {
        throw new Error(
            `Doctor is available from ${availability.startTime} to ${availability.endTime}`
        );
    }


    // 9. Check if already booked

    const alreadyBooked =
        await client.appointment.findFirst({

            where: {
                doctorId:
                    data.doctorId,

                date:
                    appointmentDate,

                status: {
                    in: [
                        "PENDING",
                        "CONFIRMED",
                    ],
                },
            },

        });

    if (alreadyBooked) {
        throw new Error(
            "This time slot is already booked"
        );
    }


    // 10. Create appointment

    const appointment =
        await client.appointment.create({

            data: {

                userId:
                    data.userId,

                doctorId:
                    data.doctorId,

                date:
                    appointmentDate,

                // Doctor consultation fee
                appointmentFee: doctor.consultationFee,
                status: data.status || "PENDING",

                reason:
                    data.reason,

                notes:
                    data.notes,
            },

        });


    // 11. Send confirmation email

    try {

        await sendAppointmentBookedEmail(

            user.email,

            user.name,

            doctor.user.name,

            appointmentDate

        );

    } catch (error) {

        console.log(
            "Appointment created but email failed:",
            error
        );

    }


    // 12. Return appointment

    return appointment;

};


// ==========================================
// GET ALL APPOINTMENTS
// ==========================================

export const getAllAppointmentsService =
    async () => {

        return await prisma.appointment.findMany({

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
    // ==========================================
// GET APPOINTMENT BY ID
// ==========================================

export const getAppointmentByIdService = async (
    id: string
) => {

    return await prisma.appointment.findUnique({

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


// ==========================================
// GET MY APPOINTMENTS - PATIENT
// ==========================================

export const getMyAppointmentsService = async (
  userId: string
) => {

  return await prisma.appointment.findMany({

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

// ==========================================
// GET DOCTOR APPOINTMENTS
// ==========================================

export const getDoctorAppointmentsService = async (
  userId: string
) => {

  return await prisma.appointment.findMany({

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
// ==========================================
// GET HOSPITAL APPOINTMENTS
// ==========================================

export const getHospitalAppointmentsService = async (
  hospitalId: string
) => {

  return await prisma.appointment.findMany({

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

// ==========================================
// UPDATE APPOINTMENT QUEUE
// ==========================================

export const updateAppointmentQueueService = async (
  id: string,
  userId: string,
  data: {
    queueNumber?: number | null;
    queueStatus?: QueueStatus;
  }
) => {

  const appointment = await prisma.appointment.findUnique({
    where: { id },
    include: {
      doctor: {
        select: { userId: true },
      },
    },
  });

  if (!appointment) {
    throw new AppError("Appointment not found", 404);
  }

  if (appointment.doctor.userId !== userId) {
    throw new AppError(
      "You can only update your own appointments",
      403
    );
  }

  return await prisma.appointment.update({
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

// ==========================================
// UPDATE APPOINTMENT
// ==========================================

export const updateAppointmentService = async (
  id: string,
  data: any
) => {

  return await prisma.appointment.update({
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
// ==========================================
// DELETE APPOINTMENT
// ==========================================

export const deleteAppointmentService = async (
  id: string
) => {

  return await prisma.appointment.delete({
    where: {
      id,
    },
  });

};