"use client";

import { motion } from "framer-motion";
import type { SkillGroup } from "@/types/portfolio";

export function SkillCloud({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {groups.map((group, index) => (
        <motion.article
          key={group.title}
          className="rounded-lg border border-white/10 bg-white/[0.045] p-6 shadow-soft backdrop-blur"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.04 }}
        >
          <h3 className="font-display text-xl font-semibold text-white">{group.title}</h3>
          <div className="mt-5 flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <span key={skill} className="rounded-full bg-white/8 px-3 py-1.5 text-sm text-mist ring-1 ring-white/10">
                {skill}
              </span>
            ))}
          </div>
        </motion.article>
      ))}
    </div>
  );
}
