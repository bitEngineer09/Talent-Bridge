import { axiosInstance } from "../lib/axios";

export const loginApi = (data) => {
    return axiosInstance.post("/auth/login", data);
};

export const signupApi = (data) => {
    return axiosInstance.post("/auth/register", data);
};

export const refreshTokenApi = (data) => {
    return axiosInstance.post("/auth/refresh", data);
};

export const logoutApi = () => {
  return axiosInstance.post("/auth/logout");
};

export const userInfoApi = () => {
  return axiosInstance.get("/auth/me");
};

