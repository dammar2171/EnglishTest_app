import mongoose from "mongoose";
import connectDB from "../config/db";
import { QuestionModel } from "../models/question.model";
import type { QuestionType, Skill } from "../types/index";

interface SeedQuestion {
  skill: Skill;
  type: QuestionType;
  title: string;
  prompt: string;
  content?: { passage?: string; audioUrl?: string; text?: string };
  options?: { id: string; text: string }[];
  answerKey?: { optionId?: string; order?: string[]; text?: string };
}

// [title, passage, question, [3 choices], correct choice]
const mcq = [
  ["City trees", "Trees planted along streets lower summer temperatures by shading roads and releasing water vapour. They cost money to maintain, but cooler streets reduce the need for air conditioning.", "What is the main idea?", ["Street trees help cool cities", "Trees are too costly to keep", "Air conditioners harm trees"], "a"],
  ["Sleep and memory", "During sleep the brain replays information gathered during the day. Students who sleep after studying often recall more than those who stay awake.", "What does the passage suggest?", ["Study only in the morning", "Sleep helps you remember what you studied", "Staying awake improves recall"], "b"],
  ["Remote work", "Working from home saves commuting time. However, some employees say they find it harder to separate work from personal life.", "Which drawback is mentioned?", ["Longer travel", "Lower pay", "A blurred line between work and home"], "c"],
  ["Water reuse", "Several dry regions now treat used water so it can irrigate farms. This reduces pressure on rivers and underground supplies.", "Why is treated water used on farms?", ["To protect limited water sources", "To make crops grow indoors", "To raise the price of water"], "a"],
] as const;

// [title, paragraphs in the CORRECT order]
const reorder = [
  ["Making paper", ["Paper production begins with cutting wood into small chips.", "These chips are then cooked to separate the fibres.", "The fibres are mixed with water to form a pulp.", "Finally, the pulp is pressed and dried into sheets."]],
  ["The first library visit", ["A new student first registers at the front desk.", "After registering, she receives a library card.", "With this card, she can borrow up to five books.", "Those books must be returned within two weeks."]],
  ["Vaccine testing", ["Researchers first test a new vaccine in the laboratory.", "If those results are promising, small human trials follow.", "Larger trials then check how well it works.", "Only after that can regulators approve it."]],
  ["Recycling glass", ["Used glass is first collected from homes and shops.", "At the plant, it is sorted by colour.", "The sorted glass is crushed and melted.", "The melted glass is then shaped into new bottles."]],
] as const;

const dictation = [
  "The library closes at nine in the evening.",
  "Students must submit their assignments before Friday.",
  "The lecture has been moved to the main hall.",
  "Research shows that regular exercise improves concentration.",
];

// [title, topic]
const essays = [
  ["Online learning", "Some people believe online classes can replace classrooms. Do you agree or disagree?"],
  ["Public transport", "Should cities make public transport free? Discuss."],
  ["Technology and jobs", "Does automation create more problems than benefits for workers?"],
  ["Studying abroad", "What are the advantages and disadvantages of studying in another country?"],
] as const;

// [title, text]
const readAloud = [
  ["Climate", "Scientists study ice cores to learn how the climate has changed over thousands of years."],
  ["Economics", "When the supply of a product falls and demand stays the same, its price usually rises."],
  ["Health", "A balanced diet and regular physical activity reduce the risk of many diseases."],
  ["Education", "Universities encourage students to question ideas and support their arguments with evidence."],
] as const;

const ids = ["a", "b", "c", "d"];

const questions: SeedQuestion[] = [
  ...mcq.map(([title, passage, prompt, choices, correct]): SeedQuestion => ({
    skill: "reading",
    type: "MCQ_SINGLE",
    title,
    prompt,
    content: { passage },
    options: choices.map((text, i) => ({ id: ids[i]!, text })),
    answerKey: { optionId: correct },
  })),
  ...reorder.map(([title, paragraphs]): SeedQuestion => {
    const options = paragraphs.map((text, i) => ({ id: `p${i + 1}`, text }));
    return {
      skill: "reading",
      type: "REORDER_PARAGRAPHS",
      title,
      prompt: "Put the paragraphs in the correct order.",
      // shown in a mixed order
      options: [2, 0, 3, 1].map((i) => options[i]!),
      answerKey: { order: options.map((option) => option.id) },
    };
  }),
  ...dictation.map((text, i): SeedQuestion => ({
    skill: "listening",
    type: "WRITE_FROM_DICTATION",
    title: `Dictation ${i + 1}`,
    prompt: "Type the sentence you hear.",
    content: { audioUrl: `/audio/dictation-${i + 1}.mp3` },
    answerKey: { text },
  })),
  ...essays.map(([title, prompt]): SeedQuestion => ({
    skill: "writing",
    type: "ESSAY",
    title,
    prompt: `${prompt} Write 200-300 words.`,
  })),
  ...readAloud.map(([title, text]): SeedQuestion => ({
    skill: "speaking",
    type: "READ_ALOUD",
    title,
    prompt: "Read the text aloud.",
    content: { text },
  })),
];

async function seed(): Promise<void> {
  await connectDB();

  // upsert: safe to run again, and question ids stay the same
  for (const question of questions) {
    await QuestionModel.updateOne(
      { type: question.type, title: question.title },
      { $set: question },
      { upsert: true, runValidators: true },
    );
  }

  console.log(`Seeded ${questions.length} questions`);
}

seed()
  .catch((error: unknown) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());