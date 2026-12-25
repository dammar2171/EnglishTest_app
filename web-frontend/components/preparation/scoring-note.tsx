
import { Info } from "lucide-react";

export function ScoringNote() {
  return (
    <section className="bg-background">
      <div className="container-page pb-10">
        <div className="flex gap-3 rounded-xl border border-border bg-surface-low p-5">
          <Info
            size={17}
            className="mt-0.5 shrink-0 text-primary"
          />

          <div>
            <h3 className="text-title-md text-foreground">
              Scoring note
            </h3>

            <p className="mt-2 max-w-4xl text-body-sm text-muted-foreground">
              Multiple choice, re-order paragraphs, and write from
              dictation questions are scored instantly. Essays receive
              AI feedback on grammar, vocabulary, and structure.
              Read aloud scoring is coming soon. All scores are
              practice estimates, not official PTE scores.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
