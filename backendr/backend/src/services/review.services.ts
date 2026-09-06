import { prisma } from "../config/Prisma";

export const createReviewService = async (data: any) => {
  const user = await prisma.user.findUnique({
    where: { id: data.userId },
  });

  if (!user) {
    throw new Error("User not found");
  }

  const doctor = await prisma.doctor.findUnique({
    where: { id: data.doctorId },
  });

  if (!doctor) {
    throw new Error("Doctor not found");
  }

  const appointment = await prisma.appointment.findFirst({
    where: {
      userId: data.userId,
      doctorId: data.doctorId,
      status: "COMPLETED",
    },
  });

  if (!appointment) {
    throw new Error(
      "You can only review a doctor after completing an appointment with them"
    );
  }

  const existingReview = await prisma.review.findFirst({
    where: {
      userId: data.userId,
      doctorId: data.doctorId,
    },
  });

  if (existingReview) {
    throw new Error("You have already reviewed this doctor");
  }

  return await prisma.review.create({
    data,
  });
};

export const getAllReviewsService = async () => {
  return await prisma.review.findMany({
    include: {
      user: true,
      doctor: {
        include: {
          hospital: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getReviewByIdService = async (id: string) => {
  return await prisma.review.findUnique({
    where: { id },
    include: {
      user: true,
      doctor: {
        include: {
          hospital: true,
        },
      },
    },
  });
};

export const updateReviewService = async (
  id: string,
  data: any
) => {
  return await prisma.review.update({
    where: { id },
    data,
  });
};

export const deleteReviewService = async (id: string) => {
  return await prisma.review.delete({
    where: { id },
  });
};