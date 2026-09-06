"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareSurgeries = void 0;
const comp_services_1 = require("../services/comp.services");
const compareSurgeries = async (req, res) => {
    try {
        // Get query parameters
        const name = req.query.name;
        const city = req.query.city;
        const sort = req.query.sort || "low";
        // Surgery name required
        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Please enter a surgery name",
            });
        }
        // Call service
        const comparison = await (0, comp_services_1.compareSurgeriesService)(name, city, sort);
        // No surgeries found
        if (comparison.count === 0) {
            return res.status(404).json({
                success: false,
                message: "No hospitals found for this surgery",
                comparison,
            });
        }
        return res.status(200).json({
            success: true,
            message: "Surgery comparison fetched successfully",
            comparison,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.compareSurgeries = compareSurgeries;
