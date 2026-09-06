"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProfile = exports.getProfile = void 0;
const Prisma_1 = require("../config/Prisma");
// ==========================================
// GET PROFILE
// ==========================================
const getProfile = async (userId) => {
    const user = await Prisma_1.prisma.user.findUnique({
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
exports.getProfile = getProfile;
// ==========================================
// UPDATE PROFILE
// ==========================================
const updateProfile = async (userId, data) => {
    const { name, phone, image, age, gender, bloodGroup, height, weight, address, allergies, medicalHistory, currentMedicines, previousSurgeries, emergencyName, emergencyPhone, emergencyRelation, } = data;
    // ========================================
    // UPDATE USER
    // ========================================
    const user = await Prisma_1.prisma.user.update({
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
    const patient = await Prisma_1.prisma.patient.upsert({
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
exports.updateProfile = updateProfile;
