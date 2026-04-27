import { axiosInstance } from "../lib/axios";

// ASSIGN TECHNICIAN
export const createAssignmentApi = (data) =>
  axiosInstance.post("/civic-issue-assignments", data);

// GET ALL ASSIGNMENTS
export const getAssignmentsApi = () =>
  axiosInstance.get("/civic-issue-assignments");

// DELETE ASSIGNMENT
export const deleteAssignmentApi = (id) =>
  axiosInstance.delete(`/civic-issue-assignments/${id}`);