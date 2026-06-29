"use client";

import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { navItems } from "@/data/portfolio";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-ink/70 backdrop-blur-xl"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-10">
        <a href="#home" className="font-display text-base font-semibold text-white" aria-label="Chi Phuong Diep home">
          Chi Phuong Diep
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-mist transition hover:text-white">
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="/Chi-Phuong-Diep-Resume.pdf"
          className="hidden rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white shadow-glow transition hover:border-cyan/60 hover:bg-cyan/10 md:inline-flex"
        >
          Resume
        </a>
        <button
          className="rounded-full border border-white/10 p-2 text-white md:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      {open ? (
        <div className="border-t border-white/10 bg-ink/95 px-6 py-4 md:hidden">
          <div className="grid gap-3">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm text-mist hover:bg-white/8 hover:text-white">
                {item.label}
              </a>
            ))}
            <a href="/Chi-Phuong-Diep-Resume.pdf" className="rounded-lg px-3 py-2 text-sm text-cyan" onClick={() => setOpen(false)}>
              Resume
            </a>
          </div>
        </div>
      ) : null}
    </motion.header>
  );
}
