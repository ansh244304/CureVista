// src/api/hospitalApi.ts

import api from "./axios";

import type {
  Hospital,
} from "../types/hospital";

export type { Hospital } from "../types/hospital";


// ===============================
// RESPONSE TYPES
// ===============================

export interface HospitalsResponse {
  success: boolean;

  count: number;

  hospitals: Hospital[];
}


export interface HospitalResponse {
  success: boolean;

  hospital: Hospital;
}


// ===============================
// GET ALL HOSPITALS
// ===============================

export const getHospitals =
  async (): Promise<HospitalsResponse> => {

    const response =
      await api.get("/hospitals");

    return response.data;
  };


// ===============================
// GET HOSPITAL BY ID
// ===============================

export const getHospital =
  async (
    id: string
  ): Promise<HospitalResponse> => {

    const response =
      await api.get(`/hospitals/${id}`);

    return response.data;
  };


// ===============================
// CREATE HOSPITAL
// ADMIN
// ===============================

export const createHospital =
  async (
    data: Partial<Hospital>
  ) => {

    const response =
      await api.post(
        "/hospitals",
        data
      );

    return response.data;
  };


// ===============================
// UPDATE HOSPITAL
// ADMIN
// ===============================

export const updateHospital =
  async (
    id: string,
    data: Partial<Hospital>
  ) => {

    const response =
      await api.put(
        `/hospitals/${id}`,
        data
      );

    return response.data;
  };


// ===============================
// DELETE HOSPITAL
// ADMIN
// ===============================

export const deleteHospital =
  async (
    id: string
  ) => {

    const response =
      await api.delete(
        `/hospitals/${id}`
      );

    return response.data;
  };