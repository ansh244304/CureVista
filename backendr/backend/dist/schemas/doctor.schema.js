"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateDoctorSchema = exports.createDoctorSchema = void 0;
const zod_1 = require("zod");
exports.createDoctorSchema = zod_1.z.object({
    userId: zod_1.z.string().uuid("Invalid User ID"),
    hospitalId: zod_1.z.string().uuid("Invalid Hospital ID"),
    specialization: zod_1.z
        .string()
        .min(3, "Specialization is required"),
    experienceYrs: zod_1.z
        .number()
        .min(0, "Experience cannot be negative"),
    qualification: zod_1.z.string().optional(),
    bio: zod_1.z.string().optional(),
    consultationFee: zod_1.z
        .number()
        .positive("Consultation fee must be positive"),
});
exports.updateDoctorSchema = exports.createDoctorSchema.partial();
