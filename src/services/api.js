import axios from "axios";
import { API_BASE, STORAGE_KEYS } from "../../utils/constants";

const api = axios.create({
  baseURL: API_BASE,
});


api.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.ADMIN_TOKEN);

  if (token) {
    config.headers["x-admin-token"] = token;
  }

  return config;
});


export default {
  get: (url, params = {}) => api.get(url, { params }),
  post: (url, data = {}) => api.post(url, data),
  put: (url, data = {}) => api.put(url, data),
  delete: (url) => api.delete(url),
};
