import { GraduationCap } from "lucide-react";
import { Section } from "@/components/Section";
import { SkillCloud } from "@/components/SkillCloud";
import { education, skillGroups } from "@/data/portfolio";

export function EducationSkills() {
  return (
    <>
      <Section id="education" eyebrow="Education" title="Business, analytics, AI, and information systems training.">
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((item) => (
            <article key={item.school} className="rounded-lg border border-white/10 bg-white/[0.045] p-7 shadow-soft backdrop-blur">
              <GraduationCap className="text-cyan" size={28} />
              <h3 className="mt-5 font-display text-2xl font-semibold text-white">{item.school}</h3>
              <p className="mt-2 text-cyan">{item.credential}</p>
              <p className="mt-1 text-sm text-mist">{item.location} · {item.period}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.details.map((detail) => (
                  <span key={detail} className="rounded-full bg-white/8 px-3 py-1.5 text-sm text-mist ring-1 ring-white/10">
                    {detail}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section id="skills" eyebrow="Skills" title="A toolkit for analysis, AI prototypes, systems work, and stakeholder delivery.">
        <SkillCloud groups={skillGroups} />
      </Section>
    </>
  );
}
