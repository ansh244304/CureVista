"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateHospitalSchema = exports.createHospitalSchema = void 0;
const zod_1 = require("zod");
exports.createHospitalSchema = zod_1.z.object({
    name: zod_1.z.string().min(3, "Hospital name is required"),
    city: zod_1.z.string().min(2, "City is required"),
    address: zod_1.z.string().min(5, "Address is required"),
    latitude: zod_1.z.number().optional,
    longitude: zod_1.z.number().optional,
    phone: zod_1.z.string().optional(),
    email: zod_1.z.string().email().optional(),
    website: zod_1.z.string().url().optional(),
    description: zod_1.z.string().optional(),
    imageUrl: zod_1.z.string().optional(),
});
exports.updateHospitalSchema = exports.createHospitalSchema.partial();
