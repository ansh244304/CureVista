import api from "./axios";

export const uploadReport = async (
    file: File,
    title: string,
    description?: string
) => {
    const formData = new FormData();

    formData.append("file", file);
    formData.append("title", title);

    if (description) {
        formData.append("description", description);
    }

    const response = await api.post(
        "/reports",
        formData
    );

    return response.data;
};

// Get logged-in patient's reports
export const getMyReports = async () => {
    const response = await api.get(
        "/reports"
    );

    return response.data;
};

// Get one report
export const getReportById = async (
    id: string
) => {
    const response = await api.get(
        `/reports/${id}`
    );

    return response.data;
};

// Delete report
export const deleteReport = async (
    id: string
) => {
    const response = await api.delete(
        `/reports/${id}`
    );

    return response.data;
};