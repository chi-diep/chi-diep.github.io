import { Navbar } from "@/components/Navbar";
import { About } from "@/sections/About";
import { Contact } from "@/sections/Contact";
import { EducationSkills } from "@/sections/EducationSkills";
import { Experience } from "@/sections/Experience";
import { Hero } from "@/sections/Hero";
import { Projects } from "@/sections/Projects";
import { ResearchLeadership } from "@/sections/ResearchLeadership";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Chi Phuong Diep",
    url: "https://chi-diep.github.io",
    sameAs: ["https://github.com/chi-diep", "https://www.linkedin.com/in/chi-diep"],
    jobTitle: "AI and Business Analytics Graduate Student",
    alumniOf: ["University of South Florida", "Central Michigan University"],
    knowsAbout: ["Artificial Intelligence", "Data Analytics", "Business Analytics", "Healthcare AI", "Research"]
  };

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <ResearchLeadership />
        <EducationSkills />
        <Contact />
      </main>
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-mist">
        © 2026 Chi Phuong Diep. Built with Next.js, TypeScript, and Tailwind CSS.
      </footer>
    </>
  );
}
