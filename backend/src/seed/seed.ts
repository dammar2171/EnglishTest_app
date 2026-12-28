import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";
import { cloudinary } from "../config/cloudinary.js";
import config from "../config/config.js";
import connectDB from "../config/db.js";
import { QuestionModel } from "../models/question.model.js";

interface DictationSeedItem {
  title: string;
  sentence: string;
  fileName: string;
  publicId: string;
  filePath: string;
}

const dictationSentences: string[] = [
  "The library closes at nine in the evening.",
  "Students must submit their assignments before Friday.",
  "The lecture has been moved to the main hall.",
  "Research shows that regular exercise improves concentration.",
  "The university offers financial support to international students.",
  "Climate change has a significant impact on food production.",
];

const audioDir = path.resolve(process.cwd(), "src", "audio");

const buildSeedItems = (): DictationSeedItem[] =>
  dictationSentences.map((sentence, index) => {
    const number = index + 1;
    const fileName = `dictation-${number}.mp3`;
    return {
      title: `Dictation ${number}`,
      sentence,
      fileName,
      publicId: `preppath/dictation/dictation-${number}`,
      filePath: path.join(audioDir, fileName),
    };
  });

const assertCloudinaryConfig = (): void => {
  const missing: string[] = [];
  if (!config.cloud_name) missing.push("CLOUDINARY_CLOUD_NAME");
  if (!config.api_key) missing.push("CLOUDINARY_API_KEY");
  if (!config.api_secret) missing.push("CLOUDINARY_API_SECRET");

  if (missing.length > 0) {
    throw new Error(
      `Cloudinary configuration is missing: ${missing.join(", ")}. Set these environment variables before seeding.`,
    );
  }
};

const assertAudioFilesExist = (items: DictationSeedItem[]): void => {
  const missing = items.filter((item) => !fs.existsSync(item.filePath));
  if (missing.length > 0) {
    const names = missing.map((item) => item.fileName).join(", ");
    throw new Error(
      `Missing audio file(s) in src/audio: ${names}. Add the missing file(s) before running the seed.`,
    );
  }
};

const seed = async (): Promise<void> => {
  const items = buildSeedItems();
  assertCloudinaryConfig();
  assertAudioFilesExist(items);

  await connectDB();
  console.log(`Connected to MongoDB. Seeding ${items.length} dictation question(s)...`);

  for (const item of items) {
    const uploadResult = await cloudinary.uploader.upload(item.filePath, {
      resource_type: "video",
      public_id: item.publicId,
      overwrite: true,
      invalidate: true,
    });

    const result = await QuestionModel.updateOne(
      { type: "WRITE_FROM_DICTATION", title: item.title },
      {
        $set: {
          examType: "PTE",
          skill: "listening",
          type: "WRITE_FROM_DICTATION",
          title: item.title,
          prompt: "Type the sentence you hear.",
          content: { audioUrl: uploadResult.secure_url },
          answerKey: { text: item.sentence },
        },
      },
      { upsert: true },
    );

    const action = result.upsertedCount > 0 ? "created" : "updated";
    console.log(`[${action}] ${item.title} -> ${item.publicId}`);
  }

  console.log("Dictation seed completed successfully.");
};

seed()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Seed failed: ${message}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect().catch(() => undefined);
  });
