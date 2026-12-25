import type { Attempt } from "@/types/progress";
import { api, type ApiResponse } from "./api";

export interface AttemptHistoryPage {
  attempts: Attempt[];
  page: number;
  totalPages: number;
  total: number;
}

export const getRecentAttempts = async (limit = 5) => {
  const { data } = await api.get<ApiResponse<{ attempts: Attempt[] }>>("/attempts", {
    params: { limit },
  });
  return data.data.attempts;
};

export const getAttemptHistory = async (params: {
  skill?: string;
  page?: number;
  limit?: number;
}) => {
  const { data } = await api.get<ApiResponse<AttemptHistoryPage>>("/attempts", { params });
  return data.data;
};

export type SubmitAnswerPayload = {
  questionId: string;
  answer: { optionId?: string; order?: string[]; text?: string };
  timeSpentSec?: number;
};

export const submitAnswer = async (payload: SubmitAnswerPayload) => {
  const { data } = await api.post<ApiResponse<Attempt>>("/attempts", payload);
  return data.data;
};

export const submitAudio = async (form: FormData) => {
  const { data } = await api.post<ApiResponse<Attempt>>("/attempts/audio", form);
  return data.data;
};

export const getAttemptById = async (id: string) => {
  const { data } = await api.get<ApiResponse<Attempt>>(`/attempts/${id}`);
  return data.data;
};
