import api from "./axios";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  phone?: string | null;
  createdAt?: string;
}

export interface AdminHospital {
  id: string;
  name: string;
  city: string;
  address: string;
  phone?: string | null;
  email?: string | null;
  imageUrl?: string | null;
  admin?: AdminUser | null;
  _count?: {
    doctors: number;
  };
}

export interface AdminHospitalsResponse {
  success: boolean;
  count: number;
  hospitals: AdminHospital[];
}

export interface AdminUsersResponse {
  success: boolean;
  count: number;
  users: AdminUser[];
}

export interface AssignAdminResponse {
  success: boolean;
  message: string;
  hospital: AdminHospital;
}

export const getAdminHospitals = async (): Promise<AdminHospitalsResponse> => {
  const response = await api.get("/admin/hospitals");
  return response.data;
};

export const getHospitalAdminUsers = async (): Promise<AdminUsersResponse> => {
  const response = await api.get("/admin/users", {
    params: { role: "HOSPITAL_ADMIN" },
  });
  return response.data;
};

export const assignHospitalAdmin = async (
  hospitalId: string,
  adminUserId: string,
  replace = false,
): Promise<AssignAdminResponse> => {
  const response = await api.patch(
    `/admin/hospitals/${hospitalId}/assign-admin`,
    { adminUserId, replace },
  );
  return response.data;
};

export const removeHospitalAdmin = async (hospitalId: string) => {
  const response = await api.delete(`/admin/hospitals/${hospitalId}/admin`);
  return response.data;
};
