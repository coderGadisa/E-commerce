import axios from "axios";

// Single source of truth for the API URL.
// Set VITE_API_URL in your Vercel environment variables to your Render backend URL
// (e.g. https://techstore-api-xxxx.onrender.com/api).
// No hardcoded fallback — missing VITE_API_URL will produce an obvious error
// rather than silently calling the wrong backend.
const API_URL = import.meta.env.VITE_API_URL || "";

if (!API_URL) {
  console.error(
    "[api] VITE_API_URL is not set. " +
    "Add it to your Vercel environment variables and redeploy."
  );
}

// Base URL for images served from the backend (/uploads/*)
// Strip the trailing "/api" from the API URL.
export const BASE_URL = API_URL.replace(/\/api\/?$/, "");

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user?.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
  } catch {
    // malformed localStorage — ignore
  }
  return config;
});

// Handle 401 globally — token expired / invalid
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const currentPath = window.location.pathname;
      if (currentPath !== "/login" && currentPath !== "/register") {
        localStorage.removeItem("user");
      }
    }
    return Promise.reject(error);
  }
);

export default api;
