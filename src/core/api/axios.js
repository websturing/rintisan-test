import axios from "axios";

const TOKEN = import.meta.env.VITE_API_TOKEN; // lebih aman simpan di .env

export const apiV1 = axios.create({
  baseURL: "https://api.sandbox.kasheer.id/api/v1",
});

export const apiV2 = axios.create({
  baseURL: "https://api.sandbox.kasheer.id/api/v2",
});

// interceptor untuk inject token
const injectToken = (instance) => {
  instance.interceptors.request.use((config) => {
    config.headers.Authorization = `Bearer ${TOKEN}`;
    return config;
  });
};

injectToken(apiV1);
injectToken(apiV2);