import { Request, Response } from "express";
import {
  getAllSurgeriesService,
  getSurgeryByIdService,
  compareSurgeryService,
} from "../services/surgery.services";


// GET ALL SURGERIES
export const getAllSurgeries = async (
  req: Request,
  res: Response
) => {
  try {
    const surgeries = await getAllSurgeriesService();

    return res.status(200).json({
      success: true,
      count: surgeries.length,
      surgeries,
    });

  } catch (error: any) {
    console.error("GET SURGERIES ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch surgeries",
    });
  }
};


// GET SURGERY BY ID
export const getSurgeryById = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    const surgery = await getSurgeryByIdService(id);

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

  } catch (error: any) {
    console.error("GET SURGERY ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch surgery",
    });
  }
};


// COMPARE SURGERY PRICES
export const compareSurgery = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    const surgery = await compareSurgeryService(id);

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

  } catch (error: any) {
    console.error("COMPARE SURGERY ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to compare surgery",
    });
  }
};