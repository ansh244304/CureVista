import { prisma } from "../config/Prisma";

export const createHospitalService = async (data: any) => {

    const hospital = await prisma.hospital.create({
        data,
    });

    return hospital;
};



//get all hospitals
export const getAllHospitalsService = async () => {
    const hospitals = await prisma.hospital.findMany({
        orderBy: {
            createdAt: "desc",
        },
    });

    return hospitals;
};

export const getHospitalByIdService = async (id: string) => {

    const hospital = await prisma.hospital.findUnique({
        where: {
            id,
        },
        include: {
            doctors: {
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
                orderBy: {
                    experienceYrs: "desc",
                },
            },
        },
    });

    return hospital;
};




export const updateHospitalService = async (
  id: string,
  data: any
) => {
  const hospital = await prisma.hospital.update({
    where: {
      id,
    },
    data,
  });

  return hospital;
};





export const deleteHospitalService = async (id: string) => {
  const hospital = await prisma.hospital.delete({
    where: {
      id,
    },
  });

  return hospital;
};