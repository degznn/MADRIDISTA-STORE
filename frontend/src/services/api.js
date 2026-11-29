import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000/api/";

const api = axios.create({ baseURL });
const tokenClient = axios.create({ baseURL });

api.interceptors.request.use((config) => {
  const access = localStorage.getItem("access_token");
  if (access) config.headers.Authorization = `Bearer ${access}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const refresh = localStorage.getItem("refresh_token");

    if (error.response?.status !== 401 || originalRequest?._retry || !refresh) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;
    try {
      const { data } = await tokenClient.post("token/refresh/", { refresh });
      localStorage.setItem("access_token", data.access);
      originalRequest.headers.Authorization = `Bearer ${data.access}`;
      return api(originalRequest);
    } catch (refreshError) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      window.dispatchEvent(new Event("auth:expired"));
      return Promise.reject(refreshError);
    }
  },
);

export default api;
