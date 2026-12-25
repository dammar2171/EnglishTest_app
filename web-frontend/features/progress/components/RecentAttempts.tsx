import { Panel } from "@/components/shared/Panel";
import { SKILL_INFO, TYPE_LABELS } from "@/lib/pte";
import { cn } from "@/lib/utils";
import type { Attempt } from "@/types/progress";

const STATUS = {
  scored: { label: "Scored", style: "bg-secondary-container text-secondary-container-foreground" },
  pending: { label: "Pending", style: "bg-muted text-muted-foreground" },
  failed: { label: "Failed", style: "bg-destructive-container text-destructive-container-foreground" },
};

export function RecentAttempts({ attempts }: { attempts: Attempt[] }) {
  return (
    <Panel className="space-y-4">
      <h3 className="text-title-lg">Recent attempts</h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[36rem] text-left text-body-sm">
          <thead className="border-b border-border text-label-sm text-muted-foreground">
            <tr>
              {["Skill", "Question type", "Date", "Score", "Status"].map((heading) => (
                <th key={heading} scope="col" className="py-2 pr-4">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {attempts.map((attempt) => (
              <tr key={attempt._id}>
                <td className="py-3 pr-4 text-label-lg">{SKILL_INFO[attempt.skill].label}</td>
                <td className="py-3 pr-4">{TYPE_LABELS[attempt.type]}</td>
                <td className="py-3 pr-4">
                  {new Date(attempt.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </td>
                <td className="py-3 pr-4 font-mono">
                  {attempt.status === "scored" ? `${attempt.score}/${attempt.maxScore}` : "—"}
                </td>
                <td className="py-3">
                  <span className={cn("rounded-full px-2 py-1 text-label-sm", STATUS[attempt.status].style)}>
                    {STATUS[attempt.status].label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}