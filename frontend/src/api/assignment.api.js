import { axiosInstance } from "../lib/axios";

export const createAssignmentApi = (data) =>
    axiosInstance.post("/assignments", data);

export const getMyAssignments = () =>
    axiosInstance.get("/assignments/my");

export const acceptAssignment = (id) =>
    axiosInstance.patch(`/assignments/${id}/accept`);

export const completeAssignment = (id) =>
    axiosInstance.patch(`/assignments/${id}/complete`);