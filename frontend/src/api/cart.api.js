import { axiosInstance } from "../lib/axios";

// add to cart
export const addToCartApi = (serviceId) => {
    return axiosInstance.post(`/cart/${serviceId}`);
}

export const getCartApi = () => axiosInstance.get("/cart");

export const deleteCartItemApi = (id) =>
    axiosInstance.delete(`/cart/${id}`);