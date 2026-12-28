import type { RequestHandler } from "express";
import multer from "multer";
import { cloudinary } from "../config/cloudinary";
import { ApiError } from "./ApiError";

export interface UploadedAudio {
  url: string;
  publicId: string;
  mimeType: string;
  buffer: Buffer;
}

const ALLOWED = ["audio/webm", "audio/ogg", "audio/mp4", "audio/mpeg", "audio/wav"];
// Cloudinary handles audio under resource_type "video"
const AUDIO_OPTIONS = { resource_type: "video", type: "authenticated" } as const;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, done) => {
    if (ALLOWED.includes(file.mimetype.split(";")[0]!)) return done(null, true);
    done(new ApiError(400, "Only audio files are allowed"));
  },
}).single("audio");

// step 1: read the file from the request
const readAudio: RequestHandler = (req, res, next) => {
  upload(req, res, (error: unknown) => {
    if (error instanceof multer.MulterError) {
      return next(new ApiError(400, error.message));
    }
    next(error);
  });
};

// step 2: send it to Cloudinary and keep the URL for the controller
const sendToCloudinary: RequestHandler = (req, res, next) => {
  if (!req.file) {
    return next(new ApiError(400, "Audio file is required"));
  }

  const mimeType = req.file.mimetype.split(";")[0] || "audio/webm";
  const buffer = req.file.buffer;

  const stream = cloudinary.uploader.upload_stream(
    { ...AUDIO_OPTIONS, folder: "pte-prep/recordings" },
    (error, result) => {
      if (error || !result) {
        console.error("Cloudinary upload failed:", error);
        return next(new ApiError(502, "Audio upload failed"));
      }

      const audio: UploadedAudio = {
        url: result.secure_url,
        publicId: result.public_id,
        mimeType,
        buffer,
      };
      res.locals.audio = audio;
      next();
    },
  );

  stream.end(buffer);
};

export const uploadAudio = [readAudio, sendToCloudinary];

export const deleteAudio = (publicId: string) =>
  cloudinary.uploader.destroy(publicId, AUDIO_OPTIONS);