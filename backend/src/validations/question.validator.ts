import { z } from "zod";
import { QUESTION_TYPES, SKILLS } from "../types";

export const questionQuerySchema = z.object({
  skill: z.enum(SKILLS).optional(),
  type: z.enum(QUESTION_TYPES).optional(),
});