import { z } from "zod";

export const createReportSchema = z.object({
    title: z.string().min(2, "Title is required"),

    description: z.string().optional(),
});