import { z } from "zod";

export const createDoctorSchema = z.object({
  userId: z.string().uuid("Invalid User ID"),

  hospitalId: z.string().uuid("Invalid Hospital ID"),

  specialization: z
    .string()
    .min(3, "Specialization is required"),

  experienceYrs: z
    .number()
    .min(0, "Experience cannot be negative"),

  qualification: z.string().optional(),

  bio: z.string().optional(),

  consultationFee: z
    .number()
    .positive("Consultation fee must be positive"),
});

export const updateDoctorSchema =
  createDoctorSchema.partial();