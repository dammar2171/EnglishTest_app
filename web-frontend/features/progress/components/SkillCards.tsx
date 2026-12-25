import { Panel } from "@/components/shared/Panel";
import { SKILL_INFO } from "@/lib/pte";
import type { Summary } from "@/types/progress";

export function SkillCards({ skills }: { skills: Summary["skills"] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {skills.map(({ skill, performance, totalAttempts }) => {
        const { label, icon: Icon } = SKILL_INFO[skill];

        return (
          <Panel key={skill} className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex size-9 items-center justify-center rounded-md bg-primary-container text-primary-container-foreground">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-label-lg">
                {performance === null ? "No score" : `${performance}%`}
              </span>
            </div>
            <div>
              <h3 className="text-title-md">{label}</h3>
              <p className="text-body-sm text-muted-foreground">
                {totalAttempts} {totalAttempts === 1 ? "attempt" : "attempts"}
              </p>
            </div>
          </Panel>
        );
      })}
    </div>
  );
}