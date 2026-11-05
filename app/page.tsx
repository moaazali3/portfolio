import React from "react";
import IntroCanvas from "@/components/IntroCanvas";
import WorkshopScene from "@/scenes/WorkshopScene";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ToolsSection from "@/components/sections/ToolsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text)",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      {/* Scene 0: Intro section containing IntroCanvas */}
      <section
        id="intro"
        aria-label="Introduction"
        style={{
          minHeight: "100vh",
          width: "100%",
          borderBottom: "1px solid var(--border-dim)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <IntroCanvas />
      </section>

      {/* Scene 1: Workshop 3D Interactive Scene */}
      <section
        id="workshop"
        aria-label="Interactive 3D Workshop"
        style={{
          minHeight: "100vh",
          width: "100%",
          borderBottom: "1px solid var(--border-dim)",
          position: "relative",
        }}
      >
        <WorkshopScene />
      </section>

      {/* Section 2: About */}
      <AboutSection />

      {/* Section 3: Featured Projects (Detailed Case Studies) */}
      <ProjectsSection />

      {/* Section 4: Capabilities, Tools & Architecture Stack */}
      <ToolsSection />

      {/* Section 5: Contact & Networks */}
      <ContactSection />

      {/* Section 6: Minimal Footer */}
      <Footer />
    </main>
  );
}
