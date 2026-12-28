import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/route";

const highlights = [
  "All 20 PTE task types",
  "Timed mock exams",
  "4-skill readiness report",
];

export function HeroSection() {
  return (
    <section className="relative isolate border-b border-border bg-[url('/hero.jpg')] bg-cover bg-top pb-16 sm:pb-24 md:pb-40">
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 pt-32 md:px-6 md:pt-40 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-6 md:items-center md:text-center lg:col-span-12">
          <h1 className="max-w-[18rem] text-display-lg-mobile text-balance text-white sm:max-w-none md:text-display-lg">
            Focused English test prep built for target scores
          </h1>

          <p className="max-w-prose text-body-md text-pretty text-white/90 sm:text-body-lg">
            Practice PTE Academic today with timed section drills, instant AI
            scoring across all four skills, and clear feedback—without
            distractions or clutter.
          </p>

          <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button
              nativeButton={false}
              render={<Link href={ROUTES.PREPARATION} />}
              className="h-11 w-full gap-2 px-6 text-label-lg text-primary-foreground sm:w-auto"
            >
              Start PTE Practice
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button
              disabled
              className="h-11 w-full px-6 text-label-lg text-primary-foreground opacity-70 sm:w-auto"
            >
              IELTS — Coming soon
            </Button>
          </div>

          <div className="flex flex-col gap-3 pt-1 text-white/90 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
            {highlights.map((text) => (
              <div key={text} className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="size-4 shrink-0 text-secondary"
                  aria-hidden="true"
                />
                <span className="text-body-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
