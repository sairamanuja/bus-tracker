import axios, { AxiosHeaders } from "axios";
import { Platform } from "react-native";

// Uses Expo public env to let native builds inject the backend base URL.
const RAW_API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000";
// On Android emulator, "localhost" points to the emulator. Remap to host.
const API_BASE_URL =
  Platform.OS === "android" && RAW_API_BASE_URL.includes("localhost")
    ? RAW_API_BASE_URL.replace("localhost", "10.0.2.2")
    : RAW_API_BASE_URL;

export const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000
});

if (__DEV__) {
  // Helpful when debugging device/env mismatches.
  // eslint-disable-next-line no-console
  console.log("HTTP base URL ->", API_BASE_URL);
}

http.interceptors.request.use((config) => {
  // Lazy-load authStore to avoid import cycles (http -> store -> api -> http).
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { authStore } = require("../store/auth.store") as typeof import("../store/auth.store");
  const token = authStore.getState().token;
  if (token) {
    const headers = config.headers instanceof AxiosHeaders ? config.headers : new AxiosHeaders(config.headers);
    headers.set("Authorization", `Bearer ${token}`);
    config.headers = headers;
  }

  if (__DEV__) {
    const method = (config.method || "get").toUpperCase();
    const path = config.url || "";
    const params = config.params ? ` params=${JSON.stringify(config.params)}` : "";
    // eslint-disable-next-line no-console
    console.log(`[HTTP req] ${method} ${path}${params}`);
  }
  return config;
});

http.interceptors.response.use(
  (response) => {
    if (__DEV__) {
      const method = (response.config.method || "get").toUpperCase();
      const path = response.config.url || "";
      // eslint-disable-next-line no-console
      console.log(`[HTTP res] ${method} ${path} -> ${response.status}`);
    }
    return response;
  },
  (error) => {
    if (__DEV__) {
      const cfg = error.config || {};
      const method = (cfg.method || "get").toUpperCase();
      const path = cfg.url || "";
      const status = error.response?.status;
      // eslint-disable-next-line no-console
      console.log(`[HTTP err] ${method} ${path} -> ${status ?? "network/error"}`, error.message);
    }
    return Promise.reject(error);
  }
);

