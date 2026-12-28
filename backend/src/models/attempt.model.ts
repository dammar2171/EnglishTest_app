import { model, Schema, type InferSchemaType } from "mongoose";
import { ATTEMPT_STATUSES, QUESTION_TYPES, SKILLS } from "../types";

const answerSchema = new Schema(
  {
    optionId: String, // MCQ
    order: { type: [String], default: undefined }, // Re-order
    text: String, // Dictation, Essay, Read Aloud transcript
  },
  { _id: false },
);

const feedbackSchema = new Schema(
  {
    summary: String,
    grammar: { type: [String], default: undefined },
    vocabulary: { type: [String], default: undefined },
    transcript: String,
    tips: { type: [String], default: undefined },
  },
  { _id: false },
);

const attemptSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    questionId: { type: Schema.Types.ObjectId, ref: "Question", required: true },
    skill: { type: String, enum: SKILLS, required: true },
    type: { type: String, enum: QUESTION_TYPES, required: true },
    answer: answerSchema,
    audioUrl: String,
    score: { type: Number, min: 0 },
    maxScore: { type: Number, min: 1 },
    status: { type: String, enum: ATTEMPT_STATUSES, default: "pending" },
    feedback: feedbackSchema,
    timeSpentSec: { type: Number, min: 0 },
  },
  { timestamps: true },
);

// fast "my history, newest first"
attemptSchema.index({ userId: 1, createdAt: -1 });

export type Attempt = InferSchemaType<typeof attemptSchema>;
export const AttemptModel = model("Attempt", attemptSchema);