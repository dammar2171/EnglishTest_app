import { api } from './client';
import type { ApiResponse } from '../types/api';
import type { Attempt, AttemptHistoryPage, Skill } from '../types/models';

export const getRecentAttempts = async (limit = 5): Promise<Attempt[]> => {
  const { data } = await api.get<ApiResponse<{ attempts: Attempt[] }>>('/attempts', {
    params: { limit },
  });
  return data.data?.attempts ?? [];
};

export const getAttemptHistory = async (params: {
  skill?: Skill;
  page?: number;
  limit?: number;
}): Promise<AttemptHistoryPage> => {
  const { data } = await api.get<ApiResponse<AttemptHistoryPage>>('/attempts', { params });
  if (!data.data) throw new Error('Invalid history response');
  return data.data;
};

export const getAttemptById = async (id: string): Promise<Attempt> => {
  const { data } = await api.get<ApiResponse<Attempt>>(`/attempts/${id}`);
  if (!data.data) throw new Error('Invalid attempt response');
  return data.data;
};

export const submitAttempt = async (payload: {
  questionId: string;
  answer: { optionId?: string; order?: string[]; text?: string };
  timeSpentSec?: number;
}): Promise<Attempt> => {
  const { data } = await api.post<ApiResponse<Attempt>>('/attempts', payload);
  if (!data.data) throw new Error('Invalid attempt response');
  return data.data;
};

export const submitAudioAttempt = async (payload: {
  questionId: string;
  audioUri: string;
  timeSpentSec?: number;
}): Promise<Attempt> => {
  const form = new FormData();
  form.append('questionId', payload.questionId);
  if (payload.timeSpentSec != null) form.append('timeSpentSec', String(payload.timeSpentSec));

  const uri = payload.audioUri;
  const name = uri.split('/').pop() || 'recording.m4a';
  const ext = (name.split('.').pop() || '').toLowerCase();
  const type =
    ext === 'mp3' ? 'audio/mpeg'
    : ext === 'wav' ? 'audio/wav'
    : ext === 'ogg' ? 'audio/ogg'
    : ext === 'webm' ? 'audio/webm'
    : 'audio/mp4';

  form.append('audio', { uri, name, type } as unknown as Blob);

  const { data } = await api.post<ApiResponse<Attempt>>('/attempts/audio', form);
  if (!data.data) throw new Error('Invalid attempt response');
  return data.data;
};
