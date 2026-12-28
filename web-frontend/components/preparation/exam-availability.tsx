
import { CheckCircle2, Clock } from "lucide-react";

export function ExamAvailability() {
  return (
    <div className="inline-flex flex-wrap items-center gap-4 rounded-lg border border-border bg-surface-low px-3 py-2">
      <div className="flex items-center gap-2">
        <span className="text-label-lg font-medium text-foreground">
          PTE Academic
        </span>

        <span className="inline-flex items-center gap-1 rounded-full bg-secondary-container px-2 py-1 text-label-sm font-medium text-secondary-container-foreground">
          <CheckCircle2 size={11} />
          Available now
        </span>
      </div>

      <div className="h-4 w-px bg-border" />

      <div className="flex items-center gap-2 text-muted-foreground">
        <span className="text-label-lg">IELTS</span>

        <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-1 text-label-sm font-medium">
          <Clock size={11} />
          Coming soon
        </span>
      </div>
    </div>
  );
}
