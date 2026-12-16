import api from "../api/axios";

export const loginUser = (credentials) => {
    return api.post("/auth/login", credentials);
};

export const registerUser = (user) => {
    return api.post("/auth/register", user);
};