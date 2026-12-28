import {
  ArrowRight,
  BookMarked,
  Check,
  Clock,
  GraduationCap,
  Lock,
  Minus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const ptePoints = [
  "Practice all 20 PTE Speaking, Writing, Reading & Listening tasks",
  "Instant 10–90 scale estimates with skill-by-skill diagnostics",
  "Full-length and sectional timed mock tests",
];

const ieltsPoints = [
  "0–9 band score estimation across all four modules",
  "Structured Writing Task 1 & Essay evaluation",
  "Timed Listening, Reading & Speaking simulations",
];

export function ExamTracksSection() {
  return (
    <section id="exams" className="border-b border-border bg-surface-low py-12 md:py-18">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 md:px-6">
        <div className="flex max-w-prose flex-col gap-2">
          <h2 className="text-headline-lg-mobile text-balance text-foreground md:text-headline-lg">
            Choose your exam track
          </h2>
          <p className="text-body-md text-pretty text-muted-foreground">
            Start preparing for PTE Academic right away. IELTS modules are
            currently in development.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          <Card className="h-full gap-0 rounded-xl border-border p-6 shadow-sm ring-0">
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <header className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-10 items-center justify-center rounded-md bg-primary-container text-primary-container-foreground">
                      <GraduationCap className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-title-lg text-foreground">
                        PTE Academic
                      </h3>
                      <p className="text-body-sm text-muted-foreground">
                        Computer-based English test
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-secondary-container px-2 py-1 text-label-sm text-secondary-container-foreground">
                    <span
                      className="size-1.5 rounded-full bg-secondary"
                      aria-hidden="true"
                    />
                    Available now
                  </span>
                </header>

                <p className="text-body-md text-muted-foreground">
                  Full preparation for university admissions and skilled
                  migration with realistic timing and instant AI scoring.
                </p>

                <ul className="flex flex-col gap-2 pt-1">
                  {ptePoints.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-secondary"
                        aria-hidden="true"
                      />
                      <span className="text-body-sm text-foreground">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <footer className="border-t border-border pt-4">
                <Button className="h-11 w-full gap-2 text-label-lg text-primary-foreground">
                  Start PTE Academic
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </footer>
            </div>
          </Card>

          <Card className="h-full gap-0 rounded-xl border-border p-6 shadow-sm ring-0">
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <header className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-10 items-center justify-center rounded-md bg-muted text-muted-foreground">
                      <BookMarked className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-title-lg text-foreground">IELTS</h3>
                      <p className="text-body-sm text-muted-foreground">
                        Academic &amp; General Training
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-muted px-2 py-1 text-label-sm text-muted-foreground">
                    <Clock className="size-3" aria-hidden="true" />
                    Coming soon
                  </span>
                </header>

                <p className="text-body-md text-muted-foreground">
                  Band-focused preparation for Academic and General Training
                  candidates, including Task 1 &amp; Task 2 writing review.
                </p>

                <ul className="flex flex-col gap-2 pt-1">
                  {ieltsPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Minus
                        className="mt-0.5 size-4 shrink-0 text-outline"
                        aria-hidden="true"
                      />
                      <span className="text-body-sm text-muted-foreground">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <footer className="border-t border-border pt-4">
                <Button
                  disabled
                  className="h-11 w-full gap-2 text-label-lg opacity-70 text-primary-foreground"
                >
                  <Lock className="size-4" aria-hidden="true" />
                  IELTS — Coming soon
                </Button>
              </footer>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
