import { notFound } from "next/navigation";
import { QuestionPractice } from "@/features/practice/components/QuestionPractice";
import { SKILLS, type Skill } from "@/types/progress";

export const instant = false;

export default async function PracticeQuestionPage({
  params,
}: {
  params: Promise<{ skill: string; questionId: string }>;
}) {
  const { skill, questionId } = await params;
  if (!SKILLS.includes(skill as Skill)) notFound();
  if (!/^[a-f\d]{24}$/i.test(questionId)) notFound();
  return <QuestionPractice skill={skill as Skill} questionId={questionId} />;
}
