import { BookOpen, Headphones, Mic, PenLine } from "lucide-react";
import { Card } from "@/components/ui/card";

const skills = [
  {
    icon: Mic,
    title: "Speaking",
    description:
      "Read Aloud, Repeat Sentence, Describe Image, and Re-tell Lecture with pronunciation & fluency checks.",
  },
  {
    icon: PenLine,
    title: "Writing",
    description:
      "Summarize Written Text and Essay tasks scored for grammar, vocabulary, structure, and word count.",
  },
  {
    icon: BookOpen,
    title: "Reading",
    description:
      "Fill in the Blanks, Re-order Paragraphs, and Multiple-Choice drills with clear answer explanations.",
  },
  {
    icon: Headphones,
    title: "Listening",
    description:
      "Summarize Spoken Text and Write from Dictation with synced audio transcripts and spelling review.",
  },
];

export function SkillsSection() {
  return (
    <section className="border-b border-border bg-background py-12 md:py-18">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 md:px-6">
        <div className="flex max-w-prose flex-col gap-2">
          <h2 className="text-headline-lg-mobile text-balance text-foreground md:text-headline-lg">
            Practice across all four skills
          </h2>
          <p className="text-body-md text-pretty text-muted-foreground">
            Targeted drills built around the exact task formats you will face on test day.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <Card key={skill.title} className="h-full gap-4 rounded-xl border-border p-6 shadow-sm ring-0">
                <span className="inline-flex size-10 items-center justify-center rounded-md bg-secondary-container text-secondary-container-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-title-lg text-foreground">{skill.title}</h3>
                  <p className="text-body-sm text-muted-foreground">{skill.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
