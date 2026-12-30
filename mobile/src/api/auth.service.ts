import { useAuthStore } from '../store/auth.store';
import type { ApiResponse } from '../types/api';
import type { AuthData } from '../types/models';
import { api } from './client';

export interface LoginValues {
  email: string;
  password: string;
}

export interface RegisterValues {
  name: string;
  email: string;
  password: string;
}

const saveSession = ({ user, ...tokens }: AuthData): void => {
  useAuthStore.getState().setSession({ ...tokens, user });
};

export const login = async (values: LoginValues): Promise<void> => {
  const { data } = await api.post<ApiResponse<AuthData>>('/auth/login', values);
  if (!data.data) throw new Error('Invalid login response');
  saveSession(data.data);
};

export const register = async (values: RegisterValues): Promise<void> => {
  const { data } = await api.post<ApiResponse<AuthData>>('/auth/register', values);
  if (!data.data) throw new Error('Invalid registration response');
  saveSession(data.data);
};

export const logout = async (): Promise<void> => {
  const { refreshToken, clearAuth } = useAuthStore.getState();
  try {
    if (refreshToken) {
      await api.post<ApiResponse<null>>('/auth/logout', { refreshToken });
    }
  } finally {
    clearAuth();
  }
};
