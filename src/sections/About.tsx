import { Section } from "@/components/Section";

export function About() {
  return (
    <Section id="about" eyebrow="Professional Story" title="From systems thinking to AI-driven decision intelligence.">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-white/10 bg-white/[0.045] p-7 shadow-soft backdrop-blur">
          <p className="text-lg leading-8 text-mist">
            Chi&apos;s path began in Information Systems and HR, where enterprise processes, people, and data all had to make sense
            together. That foundation now informs her graduate work in AI and Business Analytics at the University of South Florida.
          </p>
        </div>
        <div className="space-y-5 text-base leading-8 text-mist">
          <p>
            Her work moves between technical analysis and human impact: diagnosing telecommunications deliverability issues, building
            health-aware recommendation systems, studying privacy-preserving healthcare AI, and teaching students how to reason with data.
          </p>
          <p>
            Across research, analytics, and leadership roles, the throughline is care: listen closely, use evidence responsibly, and
            communicate findings in a way that helps people feel ready to act.
          </p>
        </div>
      </div>
    </Section>
  );
}
