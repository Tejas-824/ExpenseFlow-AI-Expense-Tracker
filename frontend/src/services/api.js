import axios from "axios";
import { BASE_URL } from "../utils/url";
import { getUserFromStorage } from "../utils/getUserFromStorage";

const api = axios.create({ baseURL: `${BASE_URL}/api/v1` });

api.interceptors.request.use((config) => {
  const token = getUserFromStorage()?.token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    // expired/invalid token on an authenticated request -> force re-login
    if (error.response?.status === 401 && error.config?.headers?.Authorization) {
      localStorage.removeItem("userInfo");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;