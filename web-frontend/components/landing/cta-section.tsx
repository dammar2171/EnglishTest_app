import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section id="contact" className="bg-background py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col gap-6 rounded-xl border border-border bg-surface-low p-8 shadow-sm md:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-prose flex-col gap-2">
            <h2 className="text-headline-lg-mobile text-balance text-foreground md:text-headline-lg">
              Ready to begin your PTE preparation?
            </h2>
            <p className="text-body-md text-pretty text-muted-foreground">
              Create a free PrepPath account to start practicing PTE Academic today. IELTS support is coming soon.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-4">
            <Button className="h-11 gap-2 px-6 text-label-lg text-primary-foreground">
              Create free account
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button disabled className="h-11 px-6 text-label-lg opacity-70 text-primary-foreground">
              IELTS — Coming soon
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
