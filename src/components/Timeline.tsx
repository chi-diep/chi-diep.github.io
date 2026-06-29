"use client";

import { motion } from "framer-motion";
import type { ExperienceItem } from "@/types/portfolio";

export function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <div className="relative pl-6">
      <div className="absolute bottom-0 left-2 top-1 w-px bg-gradient-to-b from-cyan via-orchid to-mint" />
      <div className="space-y-7">
        {items.map((item, index) => (
          <motion.article
            key={`${item.role}-${item.organization}`}
            className="relative rounded-lg border border-white/10 bg-white/[0.045] p-6 shadow-soft backdrop-blur"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.03 }}
          >
            <div className="absolute -left-[1.72rem] top-7 h-4 w-4 rounded-full border-2 border-ink bg-cyan shadow-glow" />
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="font-display text-xl font-semibold text-white">{item.role}</h3>
                <p className="text-sm text-cyan">{item.organization} · {item.location}</p>
              </div>
              <p className="text-sm text-mist">{item.period}</p>
            </div>
            <p className="mt-4 text-sm font-medium text-ice">{item.theme}</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-mist">
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
