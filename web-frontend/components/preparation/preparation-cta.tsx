
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/constants/route";

export function PreparationCTA() {
  return (
    <section className="bg-background">
      <div className="container-page pb-12 sm:pb-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-border bg-surface-low p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-lg">
            <h2 className="text-headline-lg-mobile text-balance text-foreground md:text-headline-lg">
              Start practising PTE Academic today
            </h2>

            <p className="mt-3 text-body-md text-muted-foreground">
              Save your practice sessions, review AI essay feedback,
              and track your skill readiness in one place.
            </p>
          </div>

          <Link
            href={ROUTES.REGISTER}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-label-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Create a free account
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
