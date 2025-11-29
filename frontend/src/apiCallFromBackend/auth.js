import axios from "axios";

const BASE_URL = "https://swiftsolve-backend.onrender.com/auth";

export const signupUser = async (userData) => {
  const res = await axios.post(`${BASE_URL}/signup`, userData);
  return res.data;
};

export const loginUser = async (credentials) => {
  const res = await axios.post(`${BASE_URL}/login`, credentials);
  return res.data;
};
