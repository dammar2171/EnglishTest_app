import { CircleCheck, FileCheck, TrendingUp } from "lucide-react";
import { Panel } from "@/components/shared/Panel";
import type { Summary } from "@/types/progress";

export function StatCards({ overall }: { overall: Summary["overall"] }) {
  const stats = [
    {
      label: "Performance",
      value: overall.performance === null ? "—" : `${overall.performance}%`,
      note: "From your latest scored answers",
      icon: TrendingUp,
    },
    {
      label: "Completion",
      value: `${overall.completion}%`,
      note: "Questions you have tried",
      icon: CircleCheck,
    },
    {
      label: "Total attempts",
      value: overall.totalAttempts,
      note: "All submitted answers",
      icon: FileCheck,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {stats.map(({ label, value, note, icon: Icon }) => (
        <Panel key={label} className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-label-lg text-muted-foreground">{label}</h3>
            <Icon className="size-5 text-primary" aria-hidden="true" />
          </div>
          <p className="text-headline-lg tabular-nums">{value}</p>
          <p className="text-body-sm text-muted-foreground">{note}</p>
        </Panel>
      ))}
    </div>
  );
}