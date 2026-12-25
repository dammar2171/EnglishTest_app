import type { Recommendation, Summary, TrendPoint } from "@/types/progress";
import { api, type ApiResponse } from "./api";

export const getSummary = async () =>
  (await api.get<ApiResponse<Summary>>("/progress/summary")).data.data;

export const getTrend = async (days = 30) =>
  (await api.get<ApiResponse<TrendPoint[]>>("/progress/trend", { params: { days } })).data.data;

export const getRecommendations = async () =>
  (await api.get<ApiResponse<Recommendation[]>>("/progress/recommendations")).data.data;