import { model, Schema, type InferSchemaType } from "mongoose";
import { QUESTION_TYPES, SKILLS } from "../types";

const contentSchema = new Schema(
  {
    passage: String, // MCQ
    audioUrl: String, // Write From Dictation
    text: String, // Read Aloud
  },
  { _id: false },
);

// MCQ choices, or the paragraphs to re-order
const optionSchema = new Schema(
  {
    id: { type: String, required: true },
    text: { type: String, required: true },
  },
  { _id: false },
);

const answerKeySchema = new Schema(
  {
    optionId: String, // MCQ
    order: { type: [String], default: undefined }, // Re-order
    text: String, // Dictation
  },
  { _id: false },
);

const questionSchema = new Schema(
  {
    examType: { type: String, enum: ["PTE"], default: "PTE" },
    skill: { type: String, enum: SKILLS, required: true },
    type: { type: String, enum: QUESTION_TYPES, required: true },
    title: { type: String, required: true, trim: true },
    prompt: { type: String, required: true },
    content: contentSchema,
    options: { type: [optionSchema], default: undefined },
    // never sent to the client
    answerKey: { type: answerKeySchema, select: false },
  },
  { timestamps: true },
);

questionSchema.index({ examType: 1, skill: 1, type: 1 });

export type Question = InferSchemaType<typeof questionSchema>;
export const QuestionModel = model("Question", questionSchema);