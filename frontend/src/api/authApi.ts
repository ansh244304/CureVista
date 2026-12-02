// src/api/authApi.ts

import api from "./axios";

// ===============================
// LOGIN
// ===============================

export const login = async (
  data: {
    email: string;
    password: string;
  }
) => {
  const response = await api.post(
    "/auth/sign-in/email",
    data
  );

  return response.data;
};


// ===============================
// SIGNUP
// ===============================

export const signup = async (
  data: {
    name: string;
    email: string;
    password: string;
  }
) => {
  const response = await api.post(
    "/auth/sign-up/email",
    data
  );

  return response.data;
};


// ===============================
// LOGOUT
// ===============================

export const logout = async () => {
  const response = await api.post(
    "/auth/sign-out"
  );

  return response.data;
};


// ===============================
// GET CURRENT SESSION
// ===============================

export const getSession = async () => {
  const response = await api.get(
    "/auth/get-session"
  );

  return response.data;
};


// ===============================
// CHANGE PASSWORD
// ===============================

export const changePassword = async (data: {
  currentPassword: string;
  newPassword: string;
}) => {
  const response = await api.post(
    "/auth/change-password",
    {
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
      revokeOtherSessions: true,
    }
  );

  return response.data;
};

export const requestPasswordReset = async (
  email: string,
  redirectTo: string
) => {
  const response = await api.post("/auth/request-password-reset", {
    email,
    redirectTo,
  });

  return response.data;
};

export const resetPassword = async (data: {
  newPassword: string;
  token: string;
}) => {
  const response = await api.post("/auth/reset-password", data);

  return response.data;
};