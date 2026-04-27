import { axiosInstance } from "../lib/axios";

// create service
export const createServiceApi = async (formData) => {
    const res = await axiosInstance.post(
        "/admin/services",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return res.data;
};

// UPDATE SERVICE
export const updateServiceApi = async ({ id, data }) => {
    const res = await axiosInstance.put(`/service/${id}`, data);
    return res.data;
};

// DELETE SERVICE
export const deleteServiceApi = async (id) => {
    const res = await axiosInstance.delete(`/service/${id}`);
    return res.data;
};

// GET ALL BOOKINGS (ADMIN)
export const getAllBookingsApi = async () => {
    const res = await axiosInstance.get("/bookings");
    return res.data;
};

// UPDATE BOOKING STATUS
export const updateBookingStatusApi = async ({ id, status }) => {
    const res = await axiosInstance.patch(`/bookings/${id}/status`, {
        status,
    });
    return res.data;
};

// DELETE BOOKING
export const deleteBookingApi = async (id) => {
    const res = await axiosInstance.delete(`/bookings/${id}`);
    return res.data;
};
