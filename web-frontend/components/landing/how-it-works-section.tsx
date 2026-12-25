import { Layers, Target, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Target,
    label: "Step 1",
    title: "Set your target PTE score",
    description:
      "Select PTE Academic and choose your target score band to organize your daily practice queue.",
  },
  {
    icon: Layers,
    label: "Step 2",
    title: "Drill skills or take timed mocks",
    description:
      "Work through individual Speaking, Writing, Reading, and Listening tasks or sit a full timed mock test.",
  },
  {
    icon: TrendingUp,
    label: "Step 3",
    title: "Review feedback & improve",
    description:
      "Inspect your AI score breakdown, compare sample responses, and repeat weak tasks until consistent.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-b border-border bg-background py-12 md:py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 md:px-6">
        <div className="flex max-w-prose flex-col gap-2">
          <h2 className="text-headline-lg-mobile text-balance text-foreground md:text-headline-lg">
            How PrepPath works
          </h2>
          <p className="text-body-md text-pretty text-muted-foreground">
            A simple three-step workflow from your first diagnostic drill to test-day confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article key={step.label} className="flex h-full flex-col gap-4 rounded-xl border border-border bg-surface-low p-6">
                <div className="flex items-center gap-2">
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="text-label-sm text-primary">{step.label}</span>
                </div>
                <h3 className="text-title-md text-foreground">{step.title}</h3>
                <p className="text-body-sm text-muted-foreground">{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
