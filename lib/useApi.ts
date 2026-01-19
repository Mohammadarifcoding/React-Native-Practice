// src/lib/useApi.ts
import { useAuth } from "@/lib/useAuthStore";
import type { ApiError, RequestOptions } from "@/types/api";
import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestHeaders,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { useState } from "react";
import 'react-native-url-polyfill/auto';
import { supabase } from "./supabase";

/* -------------------------------
   🔹 Axios Instance
--------------------------------*/
const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.EXPO_PUBLIC_BACKEND_URL || "http://localhost:8000/",
  timeout: 12000,
  headers: { "Content-Type": "application/json" },
});

/* -------------------------------
   🔹 Attach Token Automatically
--------------------------------*/
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const { data } = await supabase.auth.getSession();
    const session = data?.session;
    if (session) {
      console.log("Session Found");
      // Ensure headers object exists and assign Authorization without replacing AxiosHeaders instance
      if (!config.headers) {
        config.headers = {} as AxiosRequestHeaders;
      }
      (config.headers as any).Authorization = `Bearer ${session.access_token}`; // set header in place
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* -------------------------------
   🔹 Response Interceptor
   - Auto logout on 401
--------------------------------*/
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
      skipAuth?: boolean;
    };

    const status = error.response?.status ?? 500;

    if (
      status === 401) {
      const auth = useAuth.getState();
      auth.logout();
    }

    const apiError: ApiError = {
      status,
      message:
        (error.response?.data as any)?.message ||
        error.message ||
        "Unexpected error",
      payload: (error.response?.data as any)?.payload || {},
    };

    return Promise.reject(apiError);
  }
);

/* -------------------------------
   🔹 useApi Hook
--------------------------------*/
export function useApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const request = async <T = unknown>(
    config: RequestOptions & { method: string; url: string; data?: any }
  ): Promise<AxiosResponse<T>> => {
    setLoading(true);
    setError(null);

    const safeConfig: InternalAxiosRequestConfig = {
      ...config,
      headers: config.headers as AxiosRequestHeaders,
    };

    try {
      const response = await apiClient.request<T>(safeConfig);
      return response;
    } catch (err: any) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const get = <T = unknown>(url: string, config: RequestOptions = {}) =>
    request<T>({ ...config, url, method: "GET" });

  const post = <T = unknown>(
    url: string,
    data?: any,
    config: RequestOptions = {}
  ) => request<T>({ ...config, url, method: "POST", data });

  const put = <T = unknown>(
    url: string,
    data?: any,
    config: RequestOptions = {}
  ) => request<T>({ ...config, url, method: "PUT", data });

  const patch = <T = unknown>(
    url: string,
    data?: any,
    config: RequestOptions = {}
  ) => request<T>({ ...config, url, method: "PATCH", data });

  const del = <T = unknown>(url: string, config: RequestOptions = {}) =>
    request<T>({ ...config, url, method: "DELETE" });

  return { loading, error, request, get, post, put, patch, delete: del };
}

/* -------------------------------
   🔹 Optional Singleton API Service
--------------------------------*/
export const ApiService = {
  get: <T = unknown>(url: string, config?: RequestOptions) =>
    apiClient.get<T>(url, config as any),

  post: <T = unknown>(url: string, data?: any, config?: RequestOptions) =>
    apiClient.post<T>(url, data, config as any),

  put: <T = unknown>(url: string, data?: any, config?: RequestOptions) =>
    apiClient.put<T>(url, data, config as any),

  patch: <T = unknown>(url: string, data?: any, config?: RequestOptions) =>
    apiClient.patch<T>(url, data, config as any),

  delete: <T = unknown>(url: string, config?: RequestOptions) =>
    apiClient.delete<T>(url, config as any),
};
