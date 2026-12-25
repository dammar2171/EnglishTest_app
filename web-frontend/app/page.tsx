import {
  CtaSection,
  ExamTracksSection,
  FeaturesSection,
  HeroSection,
  HowItWorksSection,
  SkillsSection,
  TestimonialsSection,
} from "@/components/landing";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ExamTracksSection />
      <SkillsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
