import api from "../api";

export const loginAPI = async (data) => (await api.post("/users/login", data)).data;

export const registerAPI = async ({ email, password, username }) =>
  (await api.post("/users/register", { email, password, username })).data;

export const changePasswordAPI = async ({ currentPassword, newPassword }) =>
  (await api.put("/users/change-password", { currentPassword, newPassword })).data;

export const updateProfileAPI = async ({ email, username }) =>
  (await api.put("/users/update-profile", { email, username })).data;