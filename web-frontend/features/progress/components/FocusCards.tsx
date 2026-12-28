import Link from "next/link";
import { Panel } from "@/components/shared/Panel";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/route";
import { SKILL_INFO, TYPE_LABELS } from "@/lib/pte";
import { cn } from "@/lib/utils";
import type { Recommendation, Summary } from "@/types/progress";

interface Props {
  summary: Summary;
  recommendations: Recommendation[];
}

export function FocusCards({ summary, recommendations }: Props) {
  const weak = summary.skills.filter((s) => summary.weakSkills.includes(s.skill));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel className="space-y-4">
        <h3 className="text-title-lg">Weak skills</h3>
        {weak.length === 0 ? (
          <p className="text-body-sm text-muted-foreground">
            No scored skill is below 60%.
          </p>
        ) : (
          <ul className="space-y-2">
            {weak.map(({ skill, performance }) => (
              <li key={skill} className="flex justify-between rounded-md border border-border bg-surface-low p-4">
                <span className="text-title-md">{SKILL_INFO[skill].label}</span>
                <span className="font-mono text-label-lg">{performance}%</span>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Panel className="space-y-4">
        <h3 className="text-title-lg">Recommended for you</h3>
        {recommendations.length === 0 ? (
          <p className="text-body-sm text-muted-foreground">
            No recommendations yet. Complete a few attempts to get personalized suggestions.
          </p>
        ) : (
          <ul className="space-y-2">
            {recommendations.map(({ skill, reason, question }) => (
              <li key={question._id} className="flex items-center justify-between gap-4 rounded-md border border-border bg-surface-low p-4">
                <div className="min-w-0">
                  <p className="truncate text-title-md">
                    {TYPE_LABELS[question.type]} · {question.title}
                  </p>
                  <p className="text-body-sm text-muted-foreground">{reason}</p>
                </div>
                <Link
                  href={`${ROUTES.PRACTICE}/${skill}/${question._id}`}
                  aria-label={`Practise ${SKILL_INFO[skill].label}: ${question.title}`}
                  className={cn(buttonVariants({ variant: "outline" }), "shrink-0")}
                >
                  Practise
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}