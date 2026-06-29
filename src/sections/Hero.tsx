"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Download, Sparkles } from "lucide-react";
import { stats } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[92vh] items-center overflow-hidden px-6 pb-20 pt-28 sm:px-8 lg:px-10">
      <Image
        src="/images/hero-ai-analytics.png"
        alt=""
        fill
        priority
        className="object-cover opacity-20 blur-[1px] saturate-75"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-[#160b1d]/88 to-[#120817]" />
      <div className="absolute left-[7%] top-28 h-56 w-56 rounded-full bg-orchid/18 blur-3xl" />
      <div className="absolute bottom-16 right-[9%] h-72 w-72 rounded-full bg-rose/18 blur-3xl" />
      <div className="relative mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orchid/25 bg-white/10 px-4 py-2 text-sm text-ice backdrop-blur">
            <Sparkles size={16} className="text-orchid" />
            MBA + M.S. AI & Business Analytics Candidate
          </div>
          <p className="font-display text-2xl text-mist">Hi, I&apos;m</p>
          <h1 className="mt-3 max-w-4xl font-display text-5xl font-semibold leading-[0.98] text-white sm:text-7xl lg:text-8xl">
            Chi Phuong Diep
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-mist">
            I build thoughtful bridges between people, data, and decisions, using analytics and research to make complex
            systems feel clearer, more useful, and more human.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink shadow-glow transition hover:bg-ice">
              View Projects <ArrowDown size={16} />
            </a>
            <a href="/Chi-Phuong-Diep-Resume.pdf" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan/70 hover:bg-cyan/10">
              Download Resume <Download size={16} />
            </a>
          </div>
        </motion.div>
        <motion.div
          className="grid gap-4"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.06] p-4 shadow-soft backdrop-blur-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-orchid/18 via-transparent to-rose/14" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-md">
              <Image src="/images/chi-phuong-diep.jpg" alt="Portrait of Chi Phuong Diep" fill priority className="object-cover object-[50%_20%]" sizes="(min-width: 1024px) 36vw, 90vw" />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-white/10 bg-white/[0.065] p-5 backdrop-blur-xl">
                <p className="font-display text-3xl font-semibold text-white">{stat.value}</p>
                <p className="mt-2 text-sm leading-6 text-mist">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
