"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  isSoundEnabled,
  setSoundEnabled,
  playTokenSelectSound,
} from "@/lib/audio";
import styles from "./TopBar.module.css";

const SECTION_TABS = [
  { id: "about", label: "about.md" },
  { id: "projects", label: "projects.ts" },
  { id: "contact", label: "contact.json" },
] as const;

export default function TopBar() {
  const [soundActive, setSoundActive] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setSoundActive(isSoundEnabled());
  }, []);

  // Track which content section crosses the reading line.
  useEffect(() => {
    if (pathname === "/simple") return;

    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.4;
      let current: string | null = null;

      for (const tab of SECTION_TABS) {
        const section = document.getElementById(tab.id);
        if (!section) continue;

        const rect = section.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > marker) {
          current = tab.id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [pathname]);

  // The simple route has its own header; avoid a duplicated fixed bar.
  if (pathname === "/simple") return null;

  const toggleSound = () => {
    const next = !soundActive;
    setSoundActive(next);
    setSoundEnabled(next);
    if (next) {
      playTokenSelectSound();
    }
  };

  const scrollToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const scrollToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    const section = document.getElementById(id);
    if (!section) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
    setActiveSection(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a
          href="#"
          onClick={scrollToTop}
          data-magnetic
          aria-label="Scroll to top"
          className={styles.brand}
        >
          <span aria-hidden="true" className={styles.brandMark}>
            M<span className={styles.brandAccent}>A</span>
          </span>
          <span className={styles.brandText}>Moaaz Ali</span>
        </a>

        <nav className={styles.nav} aria-label="Sections">
          {SECTION_TABS.map((tab) => {
            const active = activeSection === tab.id;

            return (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                onClick={(event) => scrollToSection(event, tab.id)}
                className={`${styles.tab} ${active ? styles.tabActive : ""}`}
                aria-current={active ? "location" : undefined}
              >
                {tab.label}
              </a>
            );
          })}
        </nav>

        <div className={styles.actions}>
          <Link
            href="/simple"
            data-magnetic
            aria-label="Switch to accessible simple version"
            className={styles.action}
          >
            Simple version
          </Link>

          <button
            type="button"
            onClick={toggleSound}
            data-magnetic
            aria-label={
              soundActive ? "Mute procedural audio" : "Enable procedural audio"
            }
            title={
              soundActive ? "Mute procedural audio" : "Enable procedural audio"
            }
            className={`${styles.action} ${
              soundActive ? styles.actionActive : ""
            }`}
          >
            <span>{soundActive ? "🔊 Sound [On]" : "🔇 Sound [Off]"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
