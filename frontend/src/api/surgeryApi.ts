import api from "./axios";

export interface Hospital {
  id: string;
  name: string;
  city: string;
  address: string;
  imageUrl?: string;
}

export interface HospitalSurgery {
  id: string;
  price: number;
  description?: string;
  hospital: Hospital;
}

export interface Surgery {
  id: string;
  name: string;
  category: string;
  description?: string;
  hospitals?: HospitalSurgery[];
}
export const getSurgeries = async () => {
  const response = await api.get("/surgeries");
  return response.data;
};
export const getAllSurgeries = async () => {
  const response = await api.get("/surgeries");
  return response.data;
};

export const getSurgeryById = async (id: string) => {
  const response = await api.get(`/surgeries/${id}`);
  return response.data;
};

export const compareSurgery = async (id: string) => {
  const response = await api.get(`/surgeries/${id}/compare`);
  return response.data;
};