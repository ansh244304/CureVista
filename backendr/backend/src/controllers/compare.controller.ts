import { Request, Response, NextFunction } from "express";

import {
  createSurgery,
  getAllSurgeries,
  getSurgeryById,
  updateSurgery,
  deleteSurgery,
} from "../services/comapre.service";

export const createSurgeryController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, category, description } = req.body;

    if (!name || !category) {
      return res.status(400).json({
        success: false,
        message: "Name and category are required",
      });
    }

    const surgery = await createSurgery({
      name,
      category,
      description,
    });

    return res.status(201).json({
      success: true,
      message: "Surgery created successfully",
      surgery,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllSurgeriesController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const surgeries = await getAllSurgeries();

    return res.status(200).json({
      success: true,
      count: surgeries.length,
      surgeries,
    });
  } catch (error) {
    next(error);
  }
};

export const getSurgeryByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const surgery = await getSurgeryById(id);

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
  } catch (error) {
    next(error);
  }
};

export const updateSurgeryController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const surgery = await updateSurgery(id, req.body);

    return res.status(200).json({
      success: true,
      message: "Surgery updated successfully",
      surgery,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteSurgeryController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    await deleteSurgery(id);

    return res.status(200).json({
      success: true,
      message: "Surgery deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};