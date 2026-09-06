"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAppointmentSchema = exports.createAppointmentSchema = void 0;
const zod_1 = require("zod");
exports.createAppointmentSchema = zod_1.z.object({
    doctorId: zod_1.z.string().min(1),
    date: zod_1.z.string().datetime(),
    reason: zod_1.z.string().optional(),
    notes: zod_1.z.string().optional(),
});
exports.updateAppointmentSchema = zod_1.z.object({
    date: zod_1.z.string().datetime().optional(),
    reason: zod_1.z.string().optional(),
    notes: zod_1.z.string().optional(),
    status: zod_1.z.string().optional(),
});
