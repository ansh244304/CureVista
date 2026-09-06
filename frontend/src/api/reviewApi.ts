// src/api/reviewApi.ts

import api from "./axios";

export interface CreateReviewData {
  doctorId: string;
  rating: number;
  comment: string;
}

export interface ReviewUser {
  id: string;
  name: string;
  image?: string | null;
}

export interface Review {
  id: string;
  rating: number;
  comment?: string | null;
  verified: boolean;
  createdAt: string;
  updatedAt: string;
  user: ReviewUser;
  doctorId: string;
  userId: string;
}

// Create a review
export const createReview = async (
  data: CreateReviewData
) => {
  const response = await api.post("/reviews", data);

  return response.data;
};

// Get all reviews for a doctor
export const getDoctorReviews = async (
  doctorId: string
): Promise<{
  success: boolean;
  count: number;
  reviews: Review[];
}> => {
  const response = await api.get(
    `/reviews/doctor/${doctorId}`
  );

  return response.data;
};

// Get all reviews
export const getAllReviews = async () => {
  const response = await api.get("/reviews");

  return response.data;
};

// Get review by ID
export const getReviewById = async (
  id: string
) => {
  const response = await api.get(`/reviews/${id}`);

  return response.data;
};

// Update review
export const updateReview = async (
  id: string,
  data: {
    rating?: number;
    comment?: string;
  }
) => {
  const response = await api.put(
    `/reviews/${id}`,
    data
  );

  return response.data;
};

// Delete review
export const deleteReview = async (
  id: string
) => {
  const response = await api.delete(
    `/reviews/${id}`
  );

  return response.data;
};