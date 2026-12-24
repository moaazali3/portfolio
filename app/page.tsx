"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Hero from "@/components/Hero";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import HowIWorkSection from "@/components/sections/HowIWorkSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";
import type { ProjectCategory } from "@/content/projects";

export type SiteTheme = "light" | "dotnet" | "flutter" | "data";

const CATEGORY_TO_THEME: Record<ProjectCategory, SiteTheme> = {
  All: "light",
  Web: "dotnet",
  Mobile: "flutter",
  Data: "data",
};

const THEME_TO_CATEGORY: Record<SiteTheme, ProjectCategory> = {
  light: "All",
  dotnet: "Web",
  flutter: "Mobile",
  data: "Data",
};

export default function Home() {
  const projectsRef = useRef<HTMLDivElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [siteTheme, setSiteTheme] = useState<SiteTheme>("light");

  // Apply full-site Dark Brand theme on <html data-theme="..."> without white-flash cleanup between switches
  useEffect(() => {
    const root = document.documentElement;
    if (siteTheme === "light") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", siteTheme);
    }
  }, [siteTheme]);

  // Only reset data-theme when leaving the Home route completely
  useEffect(() => {
    return () => {
      document.documentElement.removeAttribute("data-theme");
    };
  }, []);

  const handleThemeAndFilterChange = useCallback((theme: SiteTheme) => {
    setSiteTheme(theme);
    setActiveCategory(THEME_TO_CATEGORY[theme]);
  }, []);

  const handleFilterChange = useCallback((category: ProjectCategory) => {
    setActiveCategory(category);
    setSiteTheme(CATEGORY_TO_THEME[category]);
  }, []);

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
        transition: "background-color 350ms ease, color 300ms ease",
      }}
    >
      {/* Hero with v1 -> v2 -> v3 (Run + binary) -> v4 (3D Dark Brand Flip Card) */}
      <Hero
        siteTheme={siteTheme}
        onExploreProjects={handleExploreProjects}
        onThemeChange={handleThemeAndFilterChange}
      />

      {/* Section 2: Selected projects (synced with Hero v4 theme & filter) */}
      <div ref={projectsRef}>
        <ProjectsSection
          activeFilter={activeCategory}
          onFilterChange={handleFilterChange}
        />
      </div>

      {/* Section 3: Experience (separate from Projects) */}
      <ExperienceSection />

      {/* Section 4: About */}
      <AboutSection />

      {/* Section 4: How I work */}
      <HowIWorkSection />

      {/* Section 5: Contact & networks */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
