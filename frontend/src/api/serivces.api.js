import { axiosInstance } from "../lib/axios";

// get service by id
export const getServiceById = async (id) => {
    return await axiosInstance.get(`/service/${id}`);
};

export const getServicesByCategory = (category) => {
  return axiosInstance.get("/service", {
    params: { category },
  });
};

//  GET NEW SERVICES
export const getNewServicesApi = () => {
  return axiosInstance.get("/service/new");
};

// GET ALL SERVICES
export const getAllServicesApi = async () => {
    const res = await axiosInstance.get("/service");
    return res.data;
};