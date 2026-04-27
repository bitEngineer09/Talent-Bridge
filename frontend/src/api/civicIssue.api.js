import { axiosInstance } from "../lib/axios";

// CREATE ISSUE
export const createCivicIssueApi = (data) =>
    axiosInstance.post("/civic-issues", data);

// GET ALL ISSUES
export const getAllCivicIssuesApi = () =>
    axiosInstance.get("/civic-issues");

// UPDATE ISSUE
export const updateCivicIssueApi = (id, data) =>
    axiosInstance.put(`/civic-issues/${id}`, data);

// DELETE ISSUE
export const deleteCivicIssueApi = (id) =>
    axiosInstance.delete(`/civic-issues/${id}`);

// UPDATE STATUS
export const updateCivicIssueStatusApi = (id, status) =>
    axiosInstance.patch(`/civic-issues/${id}/status`, { status });