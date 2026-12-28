import { useAuthStore, type Tokens, type User } from "@/store/auth.store";
import { LoginValues,RegisterValues } from "@/features/auth/auth.schema";
import { api, type ApiResponse } from "./api";

type AuthData = Tokens & { user: User };

const saveSession = ({ user, ...tokens }: AuthData) => {
  const { setTokens, setUser } = useAuthStore.getState();
  setTokens(tokens);
  setUser(user);
};

export const login = async (values: LoginValues) => {
  const { data } = await api.post<ApiResponse<AuthData>>("/auth/login", values);
  saveSession(data.data);
};

export const register = async (values: RegisterValues) => {
  const { data } = await api.post<ApiResponse<AuthData>>("/auth/register", values);
  saveSession(data.data);
};

export const logout = async () => {
  const { refreshToken, clearAuth } = useAuthStore.getState();

  try {
    await api.post("/auth/logout", { refreshToken });
  } finally {
    clearAuth(); // log out on this device even if the request fails
  }
};