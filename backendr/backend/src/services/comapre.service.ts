import { prisma } from "../config/Prisma";

export const createSurgery = async (data: {
  name: string;
  category: string;
  description?: string;
}) => {
  return await prisma.surgery.create({
    data: {
      name: data.name,
      category: data.category,
      description: data.description,
    },
  });
};

export const getAllSurgeries = async () => {
  return await prisma.surgery.findMany({
    orderBy: {
      name: "asc",
    },
  });
};

export const getSurgeryById = async (id: string) => {
  return await prisma.surgery.findUnique({
    where: { id },
  });
};

export const updateSurgery = async (
  id: string,
  data: {
    name?: string;
    category?: string;
    description?: string;
  }
) => {
  return await prisma.surgery.update({
    where: { id },
    data,
  });
};

export const deleteSurgery = async (id: string) => {
  return await prisma.surgery.delete({
    where: { id },
  });
};