// src/api/appointmentApi.ts

import api from "./axios";

export interface CreateAppointmentData {
  doctorId: string;
  date: string;
  reason?: string;
  notes?: string;
}


// ==========================================
// CREATE APPOINTMENT - PATIENT
// ==========================================

export const createAppointment = async (
  data: CreateAppointmentData
) => {
  const response = await api.post(
    "/appointments",
    data
  );

  return response.data;
};


// ==========================================
// MY APPOINTMENTS
// ==========================================

export const getMyAppointments = async () => {
    const response = await api.get(
        "/appointments/my"
    );

    return response.data;
};


// ==========================================
// APPOINTMENT BY ID
// ==========================================

export const getAppointmentById = async (
  id: string
) => {
  const response = await api.get(
    `/appointments/${id}`
  );

  return response.data;
};


// ==========================================
// CANCEL APPOINTMENT
// ==========================================

export const cancelAppointment = async (
  id: string
) => {
  const response = await api.patch(
    `/appointments/${id}/cancel`
  );

  return response.data;
};


// ==========================================
// DOCTOR APPOINTMENTS
// ==========================================

export const getDoctorAppointments = async () => {
  const response = await api.get(
    "/appointments/doctor"
  );

  return response.data;
};


// ==========================================
// HOSPITAL APPOINTMENTS
// ==========================================

export const getHospitalAppointments = async () => {
  const response = await api.get(
    "/appointments/hospital"
  );

  return response.data;
};