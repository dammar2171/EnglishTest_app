
import { PreparationHero } from "@/components/preparation/preparation-hero";
import { SkillGrid } from "@/components/preparation/skill-grid";
import { PracticeSteps } from "@/components/preparation/practice-steps";
import { ScoringNote } from "@/components/preparation/scoring-note";
import { PreparationCTA } from "@/components/preparation/preparation-cta";

export default function PreparationPage() {
  return (
    <main className="min-h-screen bg-background pt-28 md:pt-36">
      <PreparationHero />

      <SkillGrid />

      <PracticeSteps />

      <ScoringNote />

      <PreparationCTA />
    </main>
  );
}
