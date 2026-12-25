import type { Question, QuestionType, Skill } from "@/types/progress";
import { api, type ApiResponse } from "./api";

export const getQuestions = async (filter?: { skill?: Skill; type?: QuestionType }) => {
  const { data } = await api.get<ApiResponse<Question[]>>("/questions", {
    params: filter,
  });
  return data.data;
};

export const getQuestionById = async (id: string) => {
  const { data } = await api.get<ApiResponse<Question>>(`/questions/${id}`);
  return data.data;
};
