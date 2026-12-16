import api from "../api/axios";

export const getAllUsers = () => {
    return api.get("/users");
};

export const updateUserRole = (id, role) => {
    return api.put(`/users/${id}/role`, { role });
};

export const deleteUser = (id) => {
    return api.delete(`/users/${id}`);
};
