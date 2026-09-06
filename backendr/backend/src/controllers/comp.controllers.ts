import { Request, Response } from "express";

import {
    compareSurgeriesService,
} from "../services/comp.services";


export const compareSurgeries = async (
    req: Request,
    res: Response
) => {

    try {

        // Get query parameters
        const name = req.query.name as string;

        const city = req.query.city as
            | string
            | undefined;

        const sort =
            (req.query.sort as string) || "low";


        // Surgery name required
        if (!name) {

            return res.status(400).json({
                success: false,
                message:
                    "Please enter a surgery name",
            });

        }


        // Call service
        const comparison =
            await compareSurgeriesService(
                name,
                city,
                sort
            );


        // No surgeries found
        if (comparison.count === 0) {

            return res.status(404).json({
                success: false,
                message:
                    "No hospitals found for this surgery",
                comparison,
            });

        }


        return res.status(200).json({

            success: true,

            message:
                "Surgery comparison fetched successfully",

            comparison,
        });


    } catch (error: any) {

        return res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};