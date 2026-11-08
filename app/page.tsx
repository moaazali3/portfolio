"use client";

import React, { useRef } from "react";
import BinaryHero from "@/components/BinaryHero";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ToolsSection from "@/components/sections/ToolsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const projectsRef = useRef<HTMLDivElement | null>(null);

  const handleExploreProjects = () => {
    if (typeof window !== "undefined") {
      const projectsEl = document.getElementById("projects");
      if (projectsEl) {
        projectsEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <main
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text)",
        minHeight: "100vh",
        width: "100%",
        position: "relative",
      }}
    >
      {/* Binary Stream Assembly Hero (Light Mode) */}
      <BinaryHero onExploreProjects={handleExploreProjects} />

      {/* Section 2: About */}
      <AboutSection />

      {/* Section 3: Featured Projects (Detailed Case Studies) */}
      <div ref={projectsRef} id="projects">
        <ProjectsSection />
      </div>

      {/* Section 4: Capabilities, Tools & Architecture Stack */}
      <ToolsSection />

      {/* Section 5: Contact & Networks */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
