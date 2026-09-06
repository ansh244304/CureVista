import { Response } from "express";
import { prisma } from "../config/Prisma";
import { AuthRequest } from "../middlewares/auth.middlewares";

import {
  createReviewSchema,
  updateReviewSchema,
} from "../schemas/review.schema";

import {
  createReviewService,
  getAllReviewsService,
  getReviewByIdService,
  updateReviewService,
  deleteReviewService,
} from "../services/review.services";

// CREATE REVIEW
export const createReview = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const data = createReviewSchema.parse({
      ...req.body,
      userId: req.user!.id,
    });

    const review = await createReviewService(data);

    return res.status(201).json({
      success: true,
      message: "Review created successfully",
      review,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL REVIEWS
export const getAllReviews = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const reviews = await getAllReviewsService();

    return res.status(200).json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET REVIEWS FOR ONE DOCTOR
export const getDoctorReviews = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { doctorId } = req.params;

    if (!doctorId) {
      return res.status(400).json({
        success: false,
        message: "Doctor ID is required",
      });
    }

    const reviews = await prisma.review.findMany({
      where: {
        doctorId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error: any) {
    console.error("GET DOCTOR REVIEWS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch doctor reviews",
    });
  }
};

// GET REVIEW BY ID
export const getReviewById = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { id } = req.params;

    const review = await getReviewByIdService(id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      });
    }

    return res.status(200).json({
      success: true,
      review,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE REVIEW
export const updateReview = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { id } = req.params;

    const review = await prisma.review.findUnique({
      where: { id },
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      });
    }

    if (
      req.user!.role !== "ADMIN" &&
      review.userId !== req.user!.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Access Denied",
      });
    }

    const data = updateReviewSchema.parse(req.body);

    const updatedReview = await updateReviewService(
      id,
      data
    );

    return res.status(200).json({
      success: true,
      message: "Review updated successfully",
      review: updatedReview,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE REVIEW
export const deleteReview = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { id } = req.params;

    const review = await prisma.review.findUnique({
      where: { id },
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      });
    }

    if (
      req.user!.role !== "ADMIN" &&
      review.userId !== req.user!.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Access Denied",
      });
    }

    await deleteReviewService(id);

    return res.status(200).json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};