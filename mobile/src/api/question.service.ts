import { api } from './client';
import type { ApiResponse } from '../types/api';
import type { Question, QuestionType, Skill } from '../types/models';

export const getQuestions = async (filter?: { skill?: Skill; type?: QuestionType }) => {
  const { data } = await api.get<ApiResponse<Question[]>>('/questions', { params: filter });
  return data.data ?? [];
};

export const getQuestionById = async (id: string) => {
  const { data } = await api.get<ApiResponse<Question>>(`/questions/${id}`);
  if (!data.data) throw new Error('Invalid question response');
  return data.data;
};
