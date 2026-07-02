import axios from "axios";
import { API_URL } from "../config/api";

export const loginUser = async (credentials) => {
  try {
    const response = await axios.post(`${API_URL}/login`, credentials);
    return response.data;
  } catch (error) {
    console.error("Login error:", error.response?.status, error.message);
    throw new Error(
      error.response?.data?.message ||
      `Login failed (Status: ${error.response?.status || "Unknown"})`
    );
  }
};
