import api from "../api/axios";

export const getMyProfile = () => {
    return api.get("/profile/me");
};

export const changePassword = (currentPassword, newPassword) => {
    return api.put("/profile/change-password", {
        currentPassword,
        newPassword,
    });
};
