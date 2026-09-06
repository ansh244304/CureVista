"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteSurgeryController = exports.updateSurgeryController = exports.getSurgeryByIdController = exports.getAllSurgeriesController = exports.createSurgeryController = void 0;
const comapre_service_1 = require("../services/comapre.service");
const createSurgeryController = async (req, res, next) => {
    try {
        const { name, category, description } = req.body;
        if (!name || !category) {
            return res.status(400).json({
                success: false,
                message: "Name and category are required",
            });
        }
        const surgery = await (0, comapre_service_1.createSurgery)({
            name,
            category,
            description,
        });
        return res.status(201).json({
            success: true,
            message: "Surgery created successfully",
            surgery,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.createSurgeryController = createSurgeryController;
const getAllSurgeriesController = async (req, res, next) => {
    try {
        const surgeries = await (0, comapre_service_1.getAllSurgeries)();
        return res.status(200).json({
            success: true,
            count: surgeries.length,
            surgeries,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllSurgeriesController = getAllSurgeriesController;
const getSurgeryByIdController = async (req, res, next) => {
    try {
        const { id } = req.params;
        const surgery = await (0, comapre_service_1.getSurgeryById)(id);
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
        next(error);
    }
};
exports.getSurgeryByIdController = getSurgeryByIdController;
const updateSurgeryController = async (req, res, next) => {
    try {
        const { id } = req.params;
        const surgery = await (0, comapre_service_1.updateSurgery)(id, req.body);
        return res.status(200).json({
            success: true,
            message: "Surgery updated successfully",
            surgery,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateSurgeryController = updateSurgeryController;
const deleteSurgeryController = async (req, res, next) => {
    try {
        const { id } = req.params;
        await (0, comapre_service_1.deleteSurgery)(id);
        return res.status(200).json({
            success: true,
            message: "Surgery deleted successfully",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteSurgeryController = deleteSurgeryController;
