import { axiosInstance } from "../lib/axios";

export const createOrderApi = (amount) => {
  return axiosInstance.post(`/payment/create-order?amount=${amount}`);
};