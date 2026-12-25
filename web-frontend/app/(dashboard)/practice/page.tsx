import Link from "next/link";
import { ArrowRight, BookOpen, Headphones, Mic, PenLine } from "lucide-react";
import { Panel } from "@/components/shared/Panel";
import { ROUTES } from "@/constants/route";
import { SKILL_LABELS, type Skill } from "@/types/progress";

export const instant = false;

const skills: { skill: Skill; description: string; icon: typeof BookOpen; types: string[] }[] = [
  {
    skill: "reading",
    description: "Comprehension and paragraph structure.",
    icon: BookOpen,
    types: ["Multiple choice", "Re-order paragraphs"],
  },
  {
    skill: "listening",
    description: "Spoken recall and spelling precision.",
    icon: Headphones,
    types: ["Write from dictation"],
  },
  {
    skill: "writing",
    description: "Structured academic argument with AI feedback.",
    icon: PenLine,
    types: ["Essay"],
  },
  {
    skill: "speaking",
    description: "Pacing, clarity, and vocal delivery.",
    icon: Mic,
    types: ["Read aloud"],
  },
];

export default function PracticePage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-headline-md">Practice</h2>
        <p className="text-muted-foreground">Choose a skill to start a focused session.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {skills.map(({ skill, description, icon: Icon, types }) => (
          <Panel
            key={skill}
            className="group flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30"
          >
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-container text-primary-container-foreground">
                <Icon size={19} />
              </div>
              <div>
                <h3 className="text-title-md text-foreground">{SKILL_LABELS[skill]}</h3>
                <p className="mt-1 text-body-sm text-muted-foreground">{description}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {types.map((t) => (
                <span key={t} className="rounded-md bg-surface-low px-2 py-1 text-label-sm text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>

            <Link
              href={`${ROUTES.PRACTICE}/${skill}`}
              className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-label-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Start practice
              <ArrowRight size={14} />
            </Link>
          </Panel>
        ))}
      </div>
    </div>
  );
}
