import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/route";

const highlights = [
  "All 20 PTE task types",
  "Timed mock exams",
  "4-skill readiness report",
];

export function HeroSection() {
  return (
    <section className="relative isolate border-b border-border bg-[url('/hero.jpg')] bg-cover bg-center py-12 md:py-40">
      <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 md:px-6 lg:grid-cols-12">
        <div className="flex flex-col items-start md:items-center  gap-6 lg:col-span-12">
          <h1 className="max-w-[14ch] text-display-lg-mobile text-balance text-white md:max-w-none md:text-display-lg">
            Focused English test prep built for target scores
          </h1>

          <p className="max-w-prose text-body-lg text-pretty text-white/90">
            Practice PTE Academic today with timed section drills, instant AI
            scoring across all four skills, and clear feedback—without
            distractions or clutter.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Button
              nativeButton={false}
              render={<Link href={ROUTES.PREPARATION} />}
              className="h-11 gap-2 px-6 text-label-lg text-primary-foreground"
            >
              Start PTE Practice
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button
              disabled
              className="h-11 px-6 text-label-lg opacity-70 text-primary-foreground"
            >
              IELTS — Coming soon
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-1 text-white/90">
            {highlights.map((text) => (
              <div key={text} className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="size-4 text-secondary"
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
