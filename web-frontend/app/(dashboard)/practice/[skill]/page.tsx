import { notFound } from "next/navigation";
import { QuestionList } from "@/features/practice/components/QuestionList";
import { SKILLS, type Skill } from "@/types/progress";

export const instant = false;

export default async function PracticeSkillPage({
  params,
}: {
  params: Promise<{ skill: string }>;
}) {
  const { skill } = await params;
  if (!SKILLS.includes(skill as Skill)) notFound();
  return <QuestionList skill={skill as Skill} />;
}
