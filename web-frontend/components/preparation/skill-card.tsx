
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Headphones,
  Mic,
  PenLine,
  type LucideIcon,
} from "lucide-react";
import { ROUTES } from "@/constants/route";

interface SkillCardProps {
  title: string;
  description: string;
  details: string;
  tags: string[];
  href: string;
  icon: LucideIcon;
  aiFeedback?: boolean;
}

export function SkillCard({
  title,
  description,
  details,
  tags,
  href,
  icon: Icon,
  aiFeedback = false,
}: SkillCardProps) {
  return (
    <article className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-sm">
      {/* Card heading */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-container text-primary-container-foreground">
            <Icon size={19} />
          </div>

          <div>
            <h3 className="text-title-md text-foreground">
              {title}
            </h3>

            <p className="mt-1 text-body-sm text-muted-foreground">
              {description}
            </p>
          </div>
        </div>

        {aiFeedback && (
          <span className="shrink-0 rounded-full bg-secondary-container px-2 py-1 text-label-sm text-secondary-container-foreground">
            ✨ AI feedback
          </span>
        )}
      </div>

      {/* Description */}
      <p className="mt-4 min-h-10 text-body-sm text-muted-foreground">
        {details}
      </p>

      {/* Tags */}
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-surface-low px-2 py-1 text-label-sm text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Action */}
      <Link
        href={href}
        className="mt-5 flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-label-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Start practice
        <ArrowRight size={14} />
      </Link>
    </article>
  );
}

// Skill data
export const skills = [
  {
    title: "Reading",
    description: "Comprehension and paragraph structure",
    details:
      "Build accuracy on academic passages by identifying key arguments and logical sentence order.",
    tags: ["Multiple choice", "Re-order paragraphs"],
    href: `${ROUTES.PRACTICE}/reading`,
    icon: BookOpen,
  },
  {
    title: "Listening",
    description: "Spoken recall and spelling precision",
    details:
      "Train short-term auditory memory by transcribing spoken sentences accurately under timed conditions.",
    tags: ["Write from dictation"],
    href: `${ROUTES.PRACTICE}/listening`,
    icon: Headphones,
  },
  {
    title: "Writing",
    description: "Structured academic argument",
    details:
      "Draft 200 to 300 word essays with a live word counter and receive targeted feedback on grammar and structure.",
    tags: ["Essay"],
    href: `${ROUTES.PRACTICE}/writing`,
    icon: PenLine,
    aiFeedback: true,
  },
  {
    title: "Speaking",
    description: "Pacing, clarity, and vocal delivery",
    details:
      "Practise reading and academic texts aloud with preparation timers and recording playback.",
    tags: ["Read aloud"],
    href: `${ROUTES.PRACTICE}/speaking`,
    icon: Mic,
  },
] satisfies SkillCardProps[];
