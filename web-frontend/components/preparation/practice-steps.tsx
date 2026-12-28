
import {
  Layers3,
  PenLine,
  Clock3,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";

const steps = [
  {
    icon: Layers3,
    title: "Choose a skill",
    description:
      "Pick Reading, Listening, Writing, or Speaking and select a question type.",
  },
  {
    icon: PenLine,
    title: "Answer",
    description:
      "Complete the prompt in a calm, distraction-free workspace with built-in timers.",
  },
  {
    icon: Clock3,
    title: "Get your result",
    description:
      "Review instant objective checks or structured AI feedback on your essay.",
  },
  {
    icon: ChartNoAxesColumnIncreasing,
    title: "Track progress",
    description:
      "Follow your completed sessions across skills to see where to focus next.",
  },
];

export function PracticeSteps() {
  return (
    <section className="bg-background">
      <div className="container-page py-10 sm:py-12">
        <p className="text-label-sm font-medium uppercase tracking-[0.14em] text-primary">
          How it works
        </p>
        <h2 className="mt-3 text-headline-lg-mobile text-balance text-foreground md:text-headline-lg">
          How practice works
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.title}
                className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
              >
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary-container text-primary-container-foreground">
                  <Icon size={17} />
                </div>

                <h3 className="mt-4 text-title-md text-foreground">
                  {step.title}
                </h3>

                <p className="mt-2 text-body-sm text-muted-foreground">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
