import { axiosInstance } from "../lib/axios";

// create booking 
export const createBookingApi = (data) =>
    axiosInstance.post("/bookings", data);

// get my bookings
export const getMyBookingsApi = () => {
  return axiosInstance.get("/bookings/my");
};