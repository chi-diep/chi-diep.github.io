import { HeartPulse, Network, Utensils } from "lucide-react";
import { Section } from "@/components/Section";
import { awards, leadership } from "@/data/portfolio";

const interests = [
  {
    title: "Healthcare AI",
    icon: HeartPulse,
    text: "Privacy-aware model development for medical image analysis, including federated learning and histopathology classification."
  },
  {
    title: "Decision Intelligence",
    icon: Network,
    text: "Analytics that help teams move from scattered evidence to decisions they can explain, trust, and improve."
  },
  {
    title: "Food Recommendation Systems",
    icon: Utensils,
    text: "Context-aware recipe recommendation for health needs and disaster relief, with attention to real human constraints."
  }
];

export function ResearchLeadership() {
  return (
    <Section id="research" eyebrow="Research & Leadership" title="Research shaped by care, context, and responsible intelligence.">
      <div className="grid gap-7">
        <div className="grid gap-5 lg:grid-cols-3">
          {interests.map(({ title, icon: Icon, text }) => (
            <article key={title} className="rounded-lg border border-white/10 bg-white/[0.045] p-6 shadow-soft backdrop-blur">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-orchid/15 text-orchid ring-1 ring-orchid/25">
                <Icon size={20} />
              </div>
              <h3 className="font-display text-2xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-mist">{text}</p>
            </article>
          ))}
        </div>
        <div className="grid gap-7 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-lg border border-white/10 bg-white/[0.045] p-7 shadow-soft backdrop-blur">
            <h3 className="font-display text-2xl font-semibold text-white">Leadership</h3>
            <ul className="mt-5 space-y-4 text-sm leading-6 text-mist">
              {leadership.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.045] p-7 shadow-soft backdrop-blur">
            <h3 className="font-display text-2xl font-semibold text-white">Awards</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {awards.map((award) => (
                <span key={award} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-mist">
                  {award}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
