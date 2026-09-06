import { prisma } from "../config/Prisma";

export const getAllSurgeriesService = async () => {
  return await prisma.surgery.findMany({
    orderBy: {
      name: "asc",
    },
  });
};

export const getSurgeryByIdService = async (id: string) => {
  return await prisma.surgery.findUnique({
    where: {
      id,
    },
  });
};

export const compareSurgeryService = async (surgeryId: string) => {
  return await prisma.surgery.findUnique({
    where: {
      id: surgeryId,
    },
    include: {
      hospitals: {
        include: {
          hospital: true,
        },
        orderBy: {
          price: "asc",
        },
      },
    },
  });
};