import { Card } from "@/components/ui/card";

const testimonials = [
  {
    quote:
      "“Practicing Repeat Sentence and Write from Dictation with exact timers helped me stay calm on exam day.”",
    name: "Aarav M.",
    meta: "University applicant · Target 79+",
  },
  {
    quote:
      "“Having all four skills in one clean dashboard made it easy to fit 30 minutes of focused practice after work.”",
    name: "Linh N.",
    meta: "Skilled migration · Target 65+",
  },
  {
    quote:
      "“The instant writing feedback showed me exactly where my grammar and structure were costing points.”",
    name: "Mateo R.",
    meta: "Postgraduate student · Target 73+",
  },
];

export function TestimonialsSection() {
  return (
    <section className="border-b border-border bg-surface-low py-12 md:py-18">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 md:px-6">
        <div className="flex max-w-prose flex-col gap-2">
          <h2 className="text-headline-lg-mobile text-balance text-foreground md:text-headline-lg">
            Student stories
          </h2>
          <p className="text-body-md text-pretty text-muted-foreground">
            Illustrative testimonial placeholders showing how learners use
            PrepPath for PTE Academic.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card
              key={t.name}
              className="h-full gap-0 rounded-xl border-border p-6 shadow-sm ring-0"
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      role="status"
                      className="inline-flex items-center rounded-sm border border-border bg-surface-low px-2 py-1 text-label-sm text-muted-foreground"
                    >
                      Sample
                    </span>
                    <span className="text-label-sm text-secondary">
                      PTE Academic
                    </span>
                  </div>
                  <p className="text-body-md text-foreground">{t.quote}</p>
                </div>
                <footer className="border-t border-border pt-3">
                  <p className="text-title-md text-foreground">{t.name}</p>
                  <p className="text-body-sm text-muted-foreground">{t.meta}</p>
                </footer>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
