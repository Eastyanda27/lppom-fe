import axios from "axios";
import {env} from "@/configs/env";

const getCookie = (name: string): string | undefined=> {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift();
}

export const api = axios.create({
  baseURL: env.API_URL,
});

api.interceptors.request.use((config) => {
  const token = getCookie("token");
  
  if (config.headers && token) {
    config.headers.Accept = "application/json";
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const erMsg = error.response?.data?.message || error.message;
    console.error(erMsg);
    
    if (error.response?.status === 401) {
      window.location.href = `/auth/login`;
    }

    return Promise.reject(error);
  }
);