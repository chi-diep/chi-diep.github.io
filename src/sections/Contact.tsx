import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/Section";
import { contactLinks } from "@/data/portfolio";

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Open to AI, data analytics, research, and product-facing analytics roles.">
      <div className="rounded-lg border border-white/10 bg-white/[0.055] p-7 shadow-soft backdrop-blur sm:p-9">
        <p className="max-w-3xl text-lg leading-8 text-mist">
          The strongest fit is work that blends technical rigor with measurable impact: AI systems, analytics products,
          healthcare research, enterprise operations, or decision intelligence.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {contactLinks.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-4 text-white transition hover:border-cyan/60 hover:bg-cyan/10">
              <span className="inline-flex items-center gap-3"><Icon size={18} /> {label}</span>
              <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}
