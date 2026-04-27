import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: "http://localhost:8080/api",
    withCredentials: true
});


axiosInstance.interceptors.request.use(config => {
    const token = localStorage.getItem("token");

    // skip login/register endpoints
    if (
        token &&
        !config.url.includes("/auth/login") &&
        !config.url.includes("/auth/register")
    ) {
        config.headers.set("Authorization", `Bearer ${token}`);
    }

    return config;
});