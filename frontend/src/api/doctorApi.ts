// src/api/doctorApi.ts

import api from "./axios";

import type {
  Doctor,
} from "../types/doctor";

export type { Doctor } from "../types/doctor";


// ===============================
// RESPONSE TYPES
// ===============================

export interface DoctorsResponse {
  success: boolean;

  count: number;

  doctors: Doctor[];
}


export interface DoctorResponse {
  success: boolean;

  doctor: Doctor;
}


// ===============================
// GET ALL DOCTORS
// ===============================

export const getDoctors =
  async (): Promise<DoctorsResponse> => {

    const response =
      await api.get("/doctors");

    return response.data;
  };


// ===============================
// GET DOCTOR BY ID
// ===============================

export const getDoctor =
  async (
    id: string
  ): Promise<DoctorResponse> => {

    const response =
      await api.get(`/doctors/${id}`);

    return response.data;
  };


// ===============================
// CREATE DOCTOR
// ===============================

export const createDoctor =
  async (
    data: Partial<Doctor>
  ) => {

    const response =
      await api.post(
        "/doctors",
        data
      );

    return response.data;
  };


// ===============================
// UPDATE DOCTOR
// ===============================

export const updateDoctor =
  async (
    id: string,
    data: Partial<Doctor>
  ) => {

    const response =
      await api.put(
        `/doctors/${id}`,
        data
      );

    return response.data;
  };


// ===============================
// DELETE DOCTOR
// ===============================

export const deleteDoctor =
  async (
    id: string
  ) => {

    const response =
      await api.delete(
        `/doctors/${id}`
      );

    return response.data;
  };