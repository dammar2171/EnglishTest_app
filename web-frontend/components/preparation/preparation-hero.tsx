import { ExamAvailability } from "./exam-availability";

export function PreparationHero() {
  return (
    <section className="bg-background">
      <div className="container-page py-12 sm:py-14">
        <div className="max-w-2xl">
          <p className="text-label-sm font-medium uppercase tracking-[0.14em] text-primary">
            PTE Academic
          </p>

          <h1 className="mt-3 text-headline-lg-mobile text-balance text-foreground md:text-headline-lg">
            Choose your preparation path
          </h1>

          <p className="mt-3 max-w-xl text-body-md text-pretty text-muted-foreground">
            Select an exam track below to practise focused question types across
            Reading, Listening, Writing, and Speaking.
          </p>

          <div className="mt-6">
            <ExamAvailability />
          </div>
        </div>
      </div>
    </section>
  );
}
