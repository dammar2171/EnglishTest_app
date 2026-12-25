import Image from "next/image";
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
    <section className="border-b border-border bg-background py-12 md:py-18">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 md:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <figure className="overflow-hidden rounded-xl border border-border bg-surface-low shadow-sm">
            <Image
              src="/hero.jpg"
              alt="Student preparing for PTE Academic at a clean minimalist study desk"
              width={800}
              height={600}
              className="block aspect-[4/3] w-full object-cover"
              priority
            />
            <figcaption className="flex items-center justify-between gap-2 border-t border-border bg-background p-4">
              <div>
                <span className="block text-label-sm text-muted-foreground">
                  Active study track
                </span>
                <span className="text-title-md text-foreground">
                  PTE Academic Readiness
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-secondary-container px-2 py-1 text-label-sm text-secondary-container-foreground">
                <span
                  className="size-1.5 rounded-full bg-secondary"
                  aria-hidden="true"
                />
                Live
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span
              role="status"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary-container px-2 py-1 text-label-sm text-secondary-container-foreground"
            >
              <span
                className="size-1.5 rounded-full bg-secondary"
                aria-hidden="true"
              />
              PTE Academic available now
            </span>
            <span
              role="status"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2 py-1 text-label-sm text-muted-foreground"
            >
              <Clock className="size-3" aria-hidden="true" />
              IELTS Coming soon
            </span>
          </div>

          <h1 className="max-w-[14ch] text-display-lg-mobile text-balance text-foreground md:max-w-none md:text-display-lg">
            Focused English test prep built for target scores
          </h1>

          <p className="max-w-prose text-body-lg text-pretty text-muted-foreground">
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
            <Button disabled className="h-11 px-6 text-label-lg opacity-70 text-primary-foreground">
              IELTS — Coming soon
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-1 text-muted-foreground">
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
