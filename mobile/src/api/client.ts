import { create, isAxiosError, type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '../store/auth.store';
import type { ApiResponse, ValidationErrorResponse } from '../types/api';
import type { Tokens } from '../types/models';

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? '';
export const IS_API_CONFIGURED = API_BASE_URL.length > 0;

type RetryConfig = InternalAxiosRequestConfig & { _retried?: boolean };

const NO_REFRESH = ['/auth/login', '/auth/register', '/auth/refresh', '/auth/logout'];

export const api = create({
  baseURL: API_BASE_URL,
  timeout: 60_000,
});

const refreshClient = create({
  baseURL: API_BASE_URL,
  timeout: 60_000,
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let refreshPromise: Promise<string> | null = null;

const requestNewTokens = async (): Promise<string> => {
  const { refreshToken, setTokens } = useAuthStore.getState();
  if (!refreshToken) throw new Error('Not logged in');

  const { data } = await refreshClient.post<ApiResponse<Tokens>>('/auth/refresh', {
    refreshToken,
  });

  if (!data.data) throw new Error('Invalid refresh response');
  setTokens(data.data);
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
      NO_REFRESH.includes(config.url ?? '')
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

    return api(config);
  },
);

type ErrorBody = ApiResponse<unknown> | ValidationErrorResponse;

export const getErrorMessage = (error: unknown): string => {
  if (isAxiosError<ErrorBody>(error)) {
    const body = error.response?.data;

    if (body && 'errors' in body && body.errors.length > 0) {
      return body.errors[0]?.message ?? body.message;
    }
    if (body?.message) return body.message;
    if (error.code === 'ECONNABORTED') return 'Request timed out. Please try again.';
    return 'Cannot reach the server';
  }
  return 'Something went wrong';
};
