import { axiosInstance } from "../lib/axios";

// CREATE TECHNICIAN
export const createTechnicianApi = async (data) => {
  const res = await axiosInstance.post("/technicians", data);
  return res.data;
};

// GET ALL TECHNICIANS
export const getTechniciansApi = async () => {
  const res = await axiosInstance.get("/technicians");
  return res.data;
};

// UPDATE TECHNICIAN
export const updateTechnicianApi = async ({ id, data }) => {
  const res = await axiosInstance.put(`/technicians/${id}`, data);
  return res.data;
};

// DELETE TECHNICIAN
export const deleteTechnicianApi = async (id) => {
  const res = await axiosInstance.delete(`/technicians/${id}`);
  return res.data;
};