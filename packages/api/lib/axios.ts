import axios, { type AxiosError, type AxiosRequestConfig } from "axios";
import { keys } from "../keys";

const env = keys();

// Get API base URL with fallback
const getBaseURL = () => {
  if (typeof window !== "undefined") {
    // Client-side
    return env.NEXT_PUBLIC_API_BASE_URL || "/api";
  }
  // Server-side
  return env.API_BASE_URL || process.env.API_BASE_URL || "/api";
};

// Get API timeout with fallback
const getTimeout = () => {
  const timeout = 
    env.NEXT_PUBLIC_API_TIMEOUT || 
    env.API_TIMEOUT || 
    "30000";
  return Number.parseInt(timeout, 10);
};

/**
 * Axios instance with default configuration
 * Includes automatic error handling, request/response interceptors
 */
export const apiClient = axios.create({
  baseURL: getBaseURL(),
  timeout: getTimeout(),
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Request interceptor
 * Add authentication tokens, modify headers, etc.
 */
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("auth_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor
 * Handle common error scenarios
 */
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    // Handle common HTTP errors
    if (error.response) {
      switch (error.response.status) {
        case 401:
          // Unauthorized - redirect to login or refresh token
          if (typeof window !== "undefined") {
            console.error("Unauthorized access - token may be invalid");
            // You can dispatch a logout action here
          }
          break;
        case 403:
          console.error("Forbidden - insufficient permissions");
          break;
        case 404:
          console.error("Resource not found");
          break;
        case 500:
          console.error("Server error");
          break;
        default:
          console.error(`API Error: ${error.response.status}`);
      }
    } else if (error.request) {
      // Request made but no response
      console.error("No response from server");
    } else {
      // Something else happened
      console.error("Request error:", error.message);
    }

    return Promise.reject(error);
  }
);

/**
 * Generic request function with type safety
 */
export const apiRequest = async <T>(
  config: AxiosRequestConfig
): Promise<T> => {
  const response = await apiClient.request<T>(config);
  return response.data;
};

