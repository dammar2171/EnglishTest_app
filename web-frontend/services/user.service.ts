import { useAuthStore, type User } from "@/store/auth.store";
import { api, type ApiResponse } from "./api";

export type Profile = User & {
  createdAt?: string;
  updatedAt?: string;
};

export const getProfile = async () => {
  const { data } = await api.get<ApiResponse<Profile>>("/users/me");
  return data.data;
};

export const updateProfile = async (values: { name?: string; email?: string }) => {
  const { data } = await api.patch<ApiResponse<Profile>>("/users/me", values);
  useAuthStore.getState().setUser({
    id: data.data.id,
    name: data.data.name,
    email: data.data.email,
    role: data.data.role,
  });
  return data.data;
};
