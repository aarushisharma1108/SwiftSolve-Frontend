import axios from "axios";

const API = axios.create({
  baseURL: "https://swiftsolve-backend.onrender.com", // backend URL
});

// Add JWT token automatically to all requests
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// Student: Raise an Issue
export const raiseIssue = (data) => API.post("/issues", data);

// Student: Get My Issues
export const getMyIssues = () => API.get("/issues/mine");

// Student: Mark Issue as Resolved
export const markIssueResolved = (id) =>
  API.patch(`/issues/${id}`, { status: "Resolved" });

// Admin: Get All Issues
export const getAllIssues = () => API.get("/issues");
