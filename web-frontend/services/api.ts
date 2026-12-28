import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/store/auth.store";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

type RetryConfig = InternalAxiosRequestConfig & { _retried?: boolean };

interface Tokens {
  accessToken: string;
  refreshToken: string;
}

const baseURL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1";
// a 401 from these must not trigger a token refresh
const NO_REFRESH = ["/auth/login", "/auth/register", "/auth/refresh", "/auth/logout"];

export const api = axios.create({
  baseURL,
  withCredentials: true, // send the refresh token cookie
  timeout: 45_000, // essay scoring can take a while
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// one shared refresh, even if many requests fail together
let refreshPromise: Promise<string> | null = null;

const requestNewTokens = async (): Promise<string> => {
  // another tab may have saved a newer refresh token
  await useAuthStore.persist.rehydrate();

  const { refreshToken, setTokens } = useAuthStore.getState();
  if (!refreshToken) throw new Error("Not logged in");

  const { data } = await axios.post<ApiResponse<Tokens>>(`${baseURL}/auth/refresh`, {
    refreshToken,
  });

  setTokens(data.data); // the old refresh token is now revoked
  return data.data.accessToken;
};

export const refreshAccessToken = (): Promise<string> => {
  refreshPromise ??= requestNewTokens().finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
};

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config as RetryConfig | undefined;

    if (
      error.response?.status !== 401 ||
      !config ||
      config._retried ||
      NO_REFRESH.includes(config.url ?? "")
    ) {
      return Promise.reject(error);
    }

    config._retried = true;

    try {
      await refreshAccessToken();
    } catch {
      useAuthStore.getState().clearAuth();
      return Promise.reject(error);
    }

    return api(config); // repeat the original request with the new token
  },
);

// readable message for forms and toasts
export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? "Cannot reach the server";
  }
  return "Something went wrong";
};