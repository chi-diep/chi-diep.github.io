import type { LucideIcon } from "lucide-react";

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  theme: string;
  highlights: string[];
}

export interface ProjectCaseStudy {
  title: string;
  period: string;
  image: string;
  problem: string;
  approach: string;
  technologies: string[];
  outcome: string;
  learning: string;
  accent: "violet" | "cyan" | "mint" | "rose";
}

export interface EducationItem {
  school: string;
  credential: string;
  location: string;
  period: string;
  details: string[];
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ContactLink {
  label: string;
  href: string;
  icon: LucideIcon;
}
