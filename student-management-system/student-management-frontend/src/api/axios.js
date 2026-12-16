import axios from "axios";

// In development this falls back to your local backend.
// In production (Vercel), set VITE_API_BASE_URL in the
// project's Environment Variables to your deployed backend
// URL, e.g. https://your-backend.onrender.com
const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8082",
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;

    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(

    (response) => response,

    (error) => {

        if (error.response?.status === 401) {

            localStorage.removeItem("token");
            localStorage.removeItem("username");
            localStorage.removeItem("role");

            window.location.href = "/";

        }

        if (error.response?.status === 403) {

            console.warn(
                "Access denied: insufficient permissions."
            );

        }

        return Promise.reject(error);

    }

);

export default api;
