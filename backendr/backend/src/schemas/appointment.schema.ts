import { z } from "zod";

export const createAppointmentSchema = z.object({
  doctorId: z.string().min(1),
  date: z.string().datetime(),
  reason: z.string().optional(),
  notes: z.string().optional(),
});

export const updateAppointmentSchema = z.object({
  date: z.string().datetime().optional(),
  reason: z.string().optional(),
  notes: z.string().optional(),
  status: z.string().optional(),
});