import { z } from "zod";
import { SKILLS } from "../types";

const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid id");
const timeSpentSec = z.coerce.number().int().min(0).optional();

export const submitAttemptSchema = z.object({
  questionId: objectId,
  answer: z.object({
    optionId: z.string().max(10).optional(),
    order: z.array(z.string().max(10)).max(20).optional(),
    text: z.string().trim().max(5000).optional(),
  }),
  timeSpentSec,
});

// multipart fields arrive as strings
export const submitAudioSchema = z.object({ questionId: objectId, timeSpentSec });

export const attemptQuerySchema = z.object({
  skill: z.enum(SKILLS).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const attemptParamsSchema = z.object({ id: objectId });

export type SubmitAttemptData = z.infer<typeof submitAttemptSchema>;
export type SubmitAudioData = z.infer<typeof submitAudioSchema>;
export type AttemptQuery = z.infer<typeof attemptQuerySchema>;