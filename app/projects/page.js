"use client";

import HeroProjects from "./components/HeroProject";
import ProjectsShowcase from "./components/ProjectShowcase";
import TechnologySection from "./components/Technology";
import CTASection from "./components/CTASection";

export default function ProjectsPage() {
  return (
    <main>
      <HeroProjects />
      <ProjectsShowcase />
      <TechnologySection />
      <CTASection />
    </main>
  );
}
