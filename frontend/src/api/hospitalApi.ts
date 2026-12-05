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


export interface HospitalDashboardStats {
  totalDoctors: number;
  totalPatients: number;
  totalAppointments: number;
  pendingAppointments: number;
  confirmedAppointments: number;
  totalSurgeryBookings: number;
  completedSurgeryBookings: number;
  surgeryRevenue: number;
}


export interface HospitalDashboardResponse {
  success: boolean;

  hospital: Hospital;

  dashboard: HospitalDashboardStats;
}


// ===============================
// GET MY HOSPITAL
// HOSPITAL ADMIN
// ===============================

export const getMyHospital =
  async (): Promise<HospitalResponse> => {

    const response =
      await api.get("/hospitals/my");

    return response.data;
  };


// ===============================
// GET HOSPITAL DASHBOARD
// HOSPITAL ADMIN
// ===============================

export const getHospitalDashboard =
  async (): Promise<HospitalDashboardResponse> => {

    const response =
      await api.get("/dashboard/hospital");

    return response.data;
  };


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