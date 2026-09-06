import api from "./axios";


// ==========================================
// GET PROFILE
// ==========================================

export const getProfile = async () => {

  const response =
    await api.get("/profile");

  return response.data;
};


// ==========================================
// UPDATE PROFILE
// ==========================================

export const updateProfile = async (
  data: unknown
) => {

  const response =
    await api.put(
      "/profile",
      data
    );

  return response.data;
};