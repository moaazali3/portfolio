"use client";

import React, { useState } from "react";
import Image from "next/image";
import TypedHeading from "@/components/ui/TypedHeading";
import { useInView } from "@/lib/useInView";
import { PROJECTS, Project, ProjectCategory } from "@/content/projects";
import styles from "./ProjectsSection.module.css";

const FALLBACK_ACCENT = "#059669";
const COUNT_DURATION = 900;

type FilterOption = {
  id: ProjectCategory;
  label: string;
};

const FILTER_OPTIONS: FilterOption[] = [
  { id: "All", label: "All" },
  { id: "Web", label: "Software Engineering" },
  { id: "Mobile", label: "Flutter" },
  { id: "Data", label: "Data Analysis" },
];

type CardTab = "overview" | "engine" | "surface";

function parseStatNumber(value: string): number | null {
  const parsed = Number(value.replace(/,/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
}

function formatStatNumber(value: number, original: string): string {
  return original.includes(",") ? value.toLocaleString("en-US") : String(value);
}

function CountUpValue({
  value,
  start,
}: {
  value: string;
  start: boolean;
}) {
  const [display, setDisplay] = React.useState(value);
  const [armed, setArmed] = React.useState(false);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setDisplay(formatStatNumber(0, value));
    setArmed(true);
  }, [value]);

  React.useEffect(() => {
    if (!armed || !start) return;

    const target = parseStatNumber(value);
    if (target === null) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const startedAt = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / COUNT_DURATION);
      const eased = 1 - Math.pow(1 - progress, 3);

      if (progress < 1) {
        setDisplay(formatStatNumber(Math.round(target * eased), value));
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [armed, start, value]);

  return (
    <strong
      className={styles.statsNumber}
      style={{ minWidth: `${value.length}ch` }}
    >
      {display}
    </strong>
  );
}

function StatsLine({
  stats,
  statsHover,
  label,
}: {
  stats: string;
  statsHover: string;
  label: string;
}) {
  const { ref, inView } = useInView<HTMLParagraphElement>({ threshold: 0.3 });

  return (
    <p
      ref={ref}
      className={styles.stats}
      aria-label={`${label} at a glance`}
    >
      <span className={styles.statsDefault}>
        {stats.split(" · ").map((part, index) => {
          const match = part.match(/^([\d.,]+%?)\s+(.+)$/);

          return (
            <React.Fragment key={part}>
              {index > 0 ? <span className={styles.statsSeparator}> · </span> : null}
              {match && !match[1].includes("%") ? (
                <>
                  <CountUpValue value={match[1]} start={inView} />{" "}
                  {match[2]}
                </>
              ) : (
                part
              )}
            </React.Fragment>
          );
        })}
      </span>

      <span className={styles.statsHover} aria-hidden="true">
        {statsHover.split(" · ").map((part, index) => {
          const [key, ...value] = part.split(": ");

          return (
            <React.Fragment key={part}>
              {index > 0 ? <span className={styles.statsSeparator}> · </span> : null}
              {value.length > 0 ? (
                <>
                  <span className={styles.statsKey}>{key}:</span>{" "}
                  <strong className={styles.statsValue}>{value.join(": ")}</strong>
                </>
              ) : (
                <strong className={styles.statsValue}>{part}</strong>
              )}
            </React.Fragment>
          );
        })}
      </span>
    </p>
  );
}

function ProjectCard({
  project,
  index,
  gridInView,
}: {
  project: Project;
  index: number;
  gridInView: boolean;
}) {
  const [activeTab, setActiveTab] = useState<CardTab>("overview");
  const [slideIndex, setSlideIndex] = useState(0);

  const accent = project.accentColor || FALLBACK_ACCENT;
  const slides =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [project.primaryImage];
  const currentSlide = slides[slideIndex] || project.primaryImage;
  const hasMultipleSlides = slides.length > 1;

  const prevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const activeCopy =
    activeTab === "engine"
      ? project.engine
      : activeTab === "surface"
        ? project.surface
        : project.description;

  return (
    <div
      className={styles.cardCell}
      data-visible={gridInView ? "true" : "false"}
      style={
        {
          "--card-delay": `${Math.min(index, 5) * 90}ms`,
        } as React.CSSProperties
      }
    >
      <article
        className={styles.card}
        style={{ "--accent": accent } as React.CSSProperties}
      >
        <div className={styles.imageWrap}>
          <Image
            src={currentSlide.src}
            alt={currentSlide.alt}
            fill
            sizes="(max-width: 720px) 100vw, (max-width: 1140px) 50vw, 540px"
            className={styles.image}
          />

          {hasMultipleSlides ? (
            <div className={styles.galleryControls}>
              <button
                type="button"
                onClick={prevSlide}
                className={styles.galleryBtn}
                aria-label={`Previous ${project.name} screenshot`}
              >
                ‹
              </button>
              <span className={styles.galleryCount} aria-live="polite">
                {slideIndex + 1} / {slides.length}
              </span>
              <button
                type="button"
                onClick={nextSlide}
                className={styles.galleryBtn}
                aria-label={`Next ${project.name} screenshot`}
              >
                ›
              </button>
            </div>
          ) : null}

          {currentSlide.caption ? (
            <div className={styles.captionBar}>{currentSlide.caption}</div>
          ) : null}
        </div>

        <div className={styles.body}>
          <div className={styles.titleRow}>
            <h3 className={styles.title}>{project.name}</h3>
            {project.badge ? (
              <span className={styles.badge}>{project.badge}</span>
            ) : null}
          </div>

          <div
            className={styles.viewTabs}
            role="tablist"
            aria-label={`${project.name} details`}
          >
            {(["overview", "engine", "surface"] as const).map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab)}
                  className={`${styles.viewTab} ${
                    isSelected ? styles.viewTabActive : ""
                  }`}
                >
                  {tab === "overview"
                    ? "Overview"
                    : tab === "engine"
                      ? "Engine"
                      : "Surface"}
                </button>
              );
            })}
          </div>

          <p className={styles.description}>{activeCopy}</p>

          <StatsLine
            stats={project.stats}
            statsHover={project.statsHover}
            label={project.name}
          />

          <ul
            className={styles.tags}
            aria-label={`${project.name} technologies`}
          >
            {project.techStack.map((tech) => (
              <li key={tech} className={styles.tag}>
                {tech}
              </li>
            ))}
          </ul>

          <div className={styles.footer}>
            <span className={styles.period}>{project.period}</span>
            <div className={styles.links}>
              {project.sourceUrl ? (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`${styles.secondaryLink} link-group`}
                >
                  <span className="text-link">Source</span>
                  <span className="arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : null}

              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className={`${styles.projectLink} link-group`}
                >
                  <span className="text-link">
                    {project.link.includes("github.com")
                      ? "View source"
                      : "View live"}
                  </span>
                  <span className="arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : (
                <span className={styles.privateLabel}>
                  {project.linkLabel || "Private repo"}
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");
  const { ref: gridRef, inView: gridInView } = useInView<HTMLDivElement>({
    threshold: 0.08,
  });

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  const getCount = (category: ProjectCategory) =>
    category === "All"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.categories.includes(category)).length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={styles.section}
    >
      <div className={styles.inner}>
        <div className={styles.headerRow}>
          <div className={styles.header}>
            <div className={styles.eyebrow}>
              <TypedHeading text="projects.ts" />
            </div>
            <h2 id="projects-heading" className={styles.heading}>
              Projects
            </h2>
            <p className={styles.subheading}>
              Shipped systems across Backend &amp; Web, Flutter Mobile, and Data
              Analysis.
            </p>
          </div>

          <div
            className={styles.filterBar}
            role="group"
            aria-label="Filter projects by discipline"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`${styles.filterBtn} ${
                    isActive ? styles.filterBtnActive : ""
                  }`}
                >
                  <span>{option.label}</span>
                  <span className={styles.filterCount}>
                    {getCount(option.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div ref={gridRef} className={styles.grid}>
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              gridInView={gridInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
