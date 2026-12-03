"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./TopBar.module.css";
import MZLogo from "@/components/ui/MZLogo";
import TikTokEditExperience from "@/components/TikTokEditExperience";

const SECTION_TABS = [
  { id: "projects", label: "projects.ts" },
  { id: "about", label: "about.md" },
  { id: "how-i-work", label: "how-i-work.md" },
  { id: "contact", label: "contact.json" },
] as const;

export default function TopBar() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const pathname = usePathname();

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

  // On narrow screens the tabs scroll sideways; keep the active one in view.
  useEffect(() => {
    if (pathname === "/simple" || !activeSection) return;

    const nav = navRef.current;
    if (!nav || nav.scrollWidth <= nav.clientWidth) return;

    const tab = nav.querySelector<HTMLElement>(
      `[data-section="${activeSection}"]`
    );
    if (!tab) return;

    const navRect = nav.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    const tabCenter =
      tabRect.left - navRect.left + nav.scrollLeft + tabRect.width / 2;

    nav.scrollLeft = Math.max(0, tabCenter - nav.clientWidth / 2);
  }, [activeSection, pathname]);

  // The simple, cv & tiktok-edits routes have their own chrome; avoid a duplicated fixed bar.
  if (
    pathname === "/simple" ||
    pathname === "/cv" ||
    pathname === "/tiktok-edits"
  ) {
    return null;
  }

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
          <MZLogo className={styles.brandMark} />
          <span className={styles.brandText}>Moaaz Ali</span>
        </a>

        <nav className={styles.nav} aria-label="Sections" ref={navRef}>
          {SECTION_TABS.map((tab) => {
            const active = activeSection === tab.id;

            return (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                data-section={tab.id}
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
            href="/cv"
            data-magnetic
            aria-label="Open and download printable CV"
            className={styles.action}
          >
            Download CV
          </Link>
          <button
            type="button"
            onClick={() => setEditOpen(true)}
            data-magnetic
            aria-label="Launch Coming For You Stickman Edit Mode"
            className={styles.action}
          >
            TikTok Edit
          </button>
          <Link
            href="/simple"
            data-magnetic
            aria-label="Switch to accessible simple version"
            className={styles.action}
          >
            Simple version
          </Link>
        </div>
      </div>

      {editOpen ? (
        <TikTokEditExperience
          autoStart
          onClose={() => setEditOpen(false)}
        />
      ) : null}
    </header>
  );
}
