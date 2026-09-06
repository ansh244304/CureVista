"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareSurgery = exports.getSurgeryById = exports.getAllSurgeries = void 0;
const surgery_services_1 = require("../services/surgery.services");
// GET ALL SURGERIES
const getAllSurgeries = async (req, res) => {
    try {
        const surgeries = await (0, surgery_services_1.getAllSurgeriesService)();
        return res.status(200).json({
            success: true,
            count: surgeries.length,
            surgeries,
        });
    }
    catch (error) {
        console.error("GET SURGERIES ERROR:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to fetch surgeries",
        });
    }
};
exports.getAllSurgeries = getAllSurgeries;
// GET SURGERY BY ID
const getSurgeryById = async (req, res) => {
    try {
        const { id } = req.params;
        const surgery = await (0, surgery_services_1.getSurgeryByIdService)(id);
        if (!surgery) {
            return res.status(404).json({
                success: false,
                message: "Surgery not found",
            });
        }
        return res.status(200).json({
            success: true,
            surgery,
        });
    }
    catch (error) {
        console.error("GET SURGERY ERROR:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to fetch surgery",
        });
    }
};
exports.getSurgeryById = getSurgeryById;
// COMPARE SURGERY PRICES
const compareSurgery = async (req, res) => {
    try {
        const { id } = req.params;
        const surgery = await (0, surgery_services_1.compareSurgeryService)(id);
        if (!surgery) {
            return res.status(404).json({
                success: false,
                message: "Surgery not found",
            });
        }
        return res.status(200).json({
            success: true,
            surgery,
        });
    }
    catch (error) {
        console.error("COMPARE SURGERY ERROR:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to compare surgery",
        });
    }
};
exports.compareSurgery = compareSurgery;
