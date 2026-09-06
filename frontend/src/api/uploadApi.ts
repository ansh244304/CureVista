// src/api/uploadApi.ts

import api from "./axios";

export const uploadAvatar = async (file: File) => {

  const formData = new FormData();

  formData.append("image", file);

  const response = await api.post(
    "/upload",
    formData
  );

  return response.data;
};