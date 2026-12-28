
import { SkillCard, skills } from "./skill-card";

export function SkillGrid() {
  return (
    <section className="bg-surface-low">
      <div className="container-page py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skills.map((skill) => (
            <SkillCard key={skill.title} {...skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
