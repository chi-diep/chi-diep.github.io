import { Timeline } from "@/components/Timeline";
import { Section } from "@/components/Section";
import { experiences } from "@/data/portfolio";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Analytical roles across research, enterprise systems, teaching, and operations.">
      <Timeline items={experiences} />
    </Section>
  );
}
