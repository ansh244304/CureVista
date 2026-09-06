import { z } from "zod";

export const createHospitalSchema = z.object({
  name: z.string().min(3, "Hospital name is required"),

  city: z.string().min(2, "City is required"),

  address: z.string().min(5, "Address is required"),

  latitude: z.number().optional,

  longitude: z.number().optional,

  phone: z.string().optional(),

  email: z.string().email().optional(),

  website: z.string().url().optional(),

  description: z.string().optional(),

  imageUrl: z.string().optional(),
});


export const updateHospitalSchema = createHospitalSchema.partial();