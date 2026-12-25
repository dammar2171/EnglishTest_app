import { BarChart3, LayoutDashboard, Sparkles, Timer } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Sparkles,
    title: "Instant AI scoring & breakdown",
    description:
      "Receive immediate feedback on pronunciation, oral fluency, grammar, and content relevance after every attempt.",
  },
  {
    icon: Timer,
    title: "Real exam pacing & timers",
    description:
      "Train under authentic countdown timers so you build speed and composure before your booked test date.",
  },
  {
    icon: BarChart3,
    title: "Skill-level gap tracking",
    description:
      "Spot which task types pull down your overall score and focus your next session where it counts most.",
  },
  {
    icon: LayoutDashboard,
    title: "Distraction-free study workspace",
    description:
      "Clean typography, accessible contrast, and zero pop-up clutter across desktop, tablet, and mobile.",
  },
];

export function FeaturesSection() {
  return (
    <section className="border-b border-border bg-surface-low py-12 md:py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 md:px-6">
        <div className="flex max-w-prose flex-col gap-2">
          <h2 className="text-headline-lg-mobile text-balance text-foreground md:text-headline-lg">
            Key features designed for steady progress
          </h2>
          <p className="text-body-md text-pretty text-muted-foreground">
            Everything you need to measure readiness and fix weak question types without clutter.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="h-full flex-row items-start gap-4 rounded-xl border-border p-6 shadow-sm ring-0">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-primary-container text-primary-container-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-title-md text-foreground">{feature.title}</h3>
                  <p className="text-body-sm text-muted-foreground">{feature.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
