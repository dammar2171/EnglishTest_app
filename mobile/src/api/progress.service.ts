import { api } from './client';
import type { ApiResponse } from '../types/api';
import type { Recommendation, Summary, TrendPoint } from '../types/models';

export const getSummary = async (): Promise<Summary> => {
  const { data } = await api.get<ApiResponse<Summary>>('/progress/summary');
  if (!data.data) throw new Error('Invalid summary response');
  return data.data;
};

export const getTrend = async (days = 30): Promise<TrendPoint[]> => {
  const { data } = await api.get<ApiResponse<TrendPoint[]>>('/progress/trend', {
    params: { days },
  });
  return data.data ?? [];
};

export const getRecommendations = async (): Promise<Recommendation[]> => {
  const { data } = await api.get<ApiResponse<Recommendation[]>>('/progress/recommendations');
  return data.data ?? [];
};
