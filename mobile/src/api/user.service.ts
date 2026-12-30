import { api } from './client';
import { useAuthStore } from '../store/auth.store';
import type { ApiResponse } from '../types/api';
import type { User } from '../types/models';

export const getProfile = async (): Promise<User> => {
  const { data } = await api.get<ApiResponse<User>>('/users/me');
  if (!data.data) throw new Error('Invalid profile response');
  useAuthStore.getState().setUser(data.data);
  return data.data;
};

export const updateProfile = async (payload: { name?: string; email?: string }): Promise<User> => {
  const { data } = await api.patch<ApiResponse<User>>('/users/me', payload);
  if (!data.data) throw new Error('Invalid profile response');
  useAuthStore.getState().setUser(data.data);
  return data.data;
};
