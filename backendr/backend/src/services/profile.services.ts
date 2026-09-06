import { prisma } from "../config/Prisma";


// ==========================================
// GET PROFILE
// ==========================================

export const getProfile = async (userId: string) => {

  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },

    include: {
      patient: true,
    },
  });


  if (!user) {
    throw new Error("User not found");
  }


  return user;
};


// ==========================================
// UPDATE PROFILE
// ==========================================

export const updateProfile = async (
  userId: string,
  data: {
    name?: string;
    phone?: string;
    image?: string;

    age?: number;
    gender?: string;
    bloodGroup?: string;

    height?: number;
    weight?: number;

    address?: string;

    allergies?: string;
    medicalHistory?: string;
    currentMedicines?: string;
    previousSurgeries?: string;

    emergencyName?: string;
    emergencyPhone?: string;
    emergencyRelation?: string;
  }
) => {

  const {
    name,
    phone,
    image,

    age,
    gender,
    bloodGroup,

    height,
    weight,

    address,

    allergies,
    medicalHistory,
    currentMedicines,
    previousSurgeries,

    emergencyName,
    emergencyPhone,
    emergencyRelation,
  } = data;


  // ========================================
  // UPDATE USER
  // ========================================

  const user = await prisma.user.update({
    where: {
      id: userId,
    },

    data: {
      ...(name !== undefined && {
        name,
      }),

      ...(phone !== undefined && {
        phone,
      }),

      ...(image !== undefined && {
        image,
      }),
    },
  });


  // ========================================
  // CREATE / UPDATE PATIENT
  // ========================================

  const patient = await prisma.patient.upsert({

    where: {
      userId,
    },

    create: {
      userId,

      age,
      gender,
      bloodGroup,

      height,
      weight,

      address,

      allergies,
      medicalHistory,
      currentMedicines,
      previousSurgeries,

      emergencyName,
      emergencyPhone,
      emergencyRelation,
    },

    update: {

      ...(age !== undefined && {
        age,
      }),

      ...(gender !== undefined && {
        gender,
      }),

      ...(bloodGroup !== undefined && {
        bloodGroup,
      }),

      ...(height !== undefined && {
        height,
      }),

      ...(weight !== undefined && {
        weight,
      }),

      ...(address !== undefined && {
        address,
      }),

      ...(allergies !== undefined && {
        allergies,
      }),

      ...(medicalHistory !== undefined && {
        medicalHistory,
      }),

      ...(currentMedicines !== undefined && {
        currentMedicines,
      }),

      ...(previousSurgeries !== undefined && {
        previousSurgeries,
      }),

      ...(emergencyName !== undefined && {
        emergencyName,
      }),

      ...(emergencyPhone !== undefined && {
        emergencyPhone,
      }),

      ...(emergencyRelation !== undefined && {
        emergencyRelation,
      }),
    },
  });


  return {
    user,
    patient,
  };
};