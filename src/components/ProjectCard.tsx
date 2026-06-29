"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectCaseStudy } from "@/types/portfolio";

const accents = {
  violet: "text-orchid",
  cyan: "text-cyan",
  mint: "text-mint",
  rose: "text-rose"
};

export function ProjectCard({ project }: { project: ProjectCaseStudy }) {
  return (
    <motion.article
      className="group grid overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] shadow-soft backdrop-blur transition hover:-translate-y-1 hover:border-white/20 md:grid-cols-[0.85fr_1.15fr]"
      whileHover={{ scale: 1.01 }}
    >
      <div className="relative min-h-[25rem] overflow-hidden p-6 md:min-h-[29rem]">
        <Image
          src={project.image}
          alt={`${project.title} project visual`}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(min-width: 768px) 38vw, 92vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#120817]/35 via-[#120817]/15 to-[#120817]/88" />
        <div className="absolute inset-0 bg-radial-grid bg-[length:18px_18px] opacity-25 mix-blend-screen" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className={`text-sm font-semibold uppercase tracking-[0.22em] ${accents[project.accent]}`}>
              {project.period}
            </span>
            <ArrowUpRight className={`opacity-80 transition group-hover:translate-x-1 group-hover:-translate-y-1 ${accents[project.accent]}`} size={20} />
          </div>
          <h3 className="max-w-sm font-display text-3xl font-semibold leading-tight text-white drop-shadow-xl">
            {project.title}
          </h3>
        </div>
      </div>
      <div className="space-y-5 p-6">
        <CaseLine label="Problem" text={project.problem} />
        <CaseLine label="Approach" text={project.approach} />
        <CaseLine label="Outcome" text={project.outcome} />
        <CaseLine label="Key learning" text={project.learning} />
        <div className="flex flex-wrap gap-2 pt-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-mist">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function CaseLine({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan">{label}</p>
      <p className="mt-1 text-sm leading-6 text-mist">{text}</p>
    </div>
  );
}
