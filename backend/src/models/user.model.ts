import { model, Schema, type InferSchemaType } from "mongoose";
import { USER_STUDENT } from "../constant";

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    // select: false -> not returned by queries unless asked for
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: [ USER_STUDENT], default:  USER_STUDENT },
  },
  { timestamps: true },
);

export type User = InferSchemaType<typeof userSchema>;
export const UserModel = model("User", userSchema);