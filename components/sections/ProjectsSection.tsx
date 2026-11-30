"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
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

function ProjectActionLink({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className: string;
}) {
  const isInternal = href.startsWith("/");
  if (isInternal) {
    return (
      <Link href={href} className={`${className} link-group`}>
        <span className="text-link">{label}</span>
        <span className="arrow" aria-hidden="true">
          ↗
        </span>
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${className} link-group`}
    >
      <span className="text-link">{label}</span>
      <span className="arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}

function ProjectModal({
  project,
  initialSlide,
  onClose,
}: {
  project: Project;
  initialSlide: number;
  onClose: () => void;
}) {
  const slides =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [project.primaryImage];
  const [slideIdx, setSlideIdx] = useState(initialSlide);
  const accent = project.accentColor || FALLBACK_ACCENT;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setSlideIdx((i) => (i + 1) % slides.length);
      if (e.key === "ArrowLeft")
        setSlideIdx((i) => (i - 1 + slides.length) % slides.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, slides.length]);

  const currentSlide = slides[slideIdx] || project.primaryImage;

  return (
    <div
      className={styles.modalBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
      data-lenis-prevent
    >
      <div
        className={styles.modalDialog}
        style={{ "--accent": accent } as React.CSSProperties}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.modalHeader}>
          <div className={styles.modalTitleWrap}>
            <h3 id="modal-project-title" className={styles.modalTitle}>
              {project.name}
            </h3>
            {project.badge ? (
              <span className={styles.badge}>{project.badge}</span>
            ) : null}
          </div>
          <button
            type="button"
            className={styles.modalClose}
            onClick={onClose}
            aria-label="Close project preview"
          >
            ✕
          </button>
        </div>

        <div className={styles.modalBody}>
          {/* Full-resolution unoptimized screenshot stage */}
          <div className={styles.modalStage}>
            <Image
              src={currentSlide.src}
              alt={currentSlide.alt}
              width={1440}
              height={900}
              unoptimized
              className={styles.modalImage}
            />
            {slides.length > 1 ? (
              <div className={styles.modalNav}>
                <button
                  type="button"
                  className={styles.modalNavBtn}
                  onClick={() =>
                    setSlideIdx((i) => (i - 1 + slides.length) % slides.length)
                  }
                  aria-label="Previous screenshot"
                >
                  ‹
                </button>
                <span className={styles.modalNavCount}>
                  {slideIdx + 1} / {slides.length}
                </span>
                <button
                  type="button"
                  className={styles.modalNavBtn}
                  onClick={() => setSlideIdx((i) => (i + 1) % slides.length)}
                  aria-label="Next screenshot"
                >
                  ›
                </button>
              </div>
            ) : null}
          </div>

          {currentSlide.caption ? (
            <p className={styles.modalCaption}>{currentSlide.caption}</p>
          ) : null}

          {slides.length > 1 ? (
            <div className={styles.thumbRow}>
              {slides.map((s, idx) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`${styles.thumbBtn} ${
                    idx === slideIdx ? styles.thumbBtnActive : ""
                  }`}
                  aria-label={`View screenshot ${idx + 1}`}
                >
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={160}
                    height={100}
                    unoptimized
                    className={styles.thumbImg}
                  />
                </button>
              ))}
            </div>
          ) : null}

          <p className={styles.modalOverview}>{project.description}</p>

          <div className={styles.modalSpecs}>
            <div className={styles.modalSpecBox}>
              <span className={styles.modalSpecLabel}>Engine / Architecture</span>
              <p className={styles.modalSpecText}>{project.engine}</p>
            </div>
            <div className={styles.modalSpecBox}>
              <span className={styles.modalSpecLabel}>Surface / Interface</span>
              <p className={styles.modalSpecText}>{project.surface}</p>
            </div>
          </div>

          <div className={styles.modalFooter}>
            <ul className={styles.tags}>
              {project.techStack.map((tech) => (
                <li key={tech} className={styles.tag}>
                  {tech}
                </li>
              ))}
            </ul>

            <div className={styles.modalActions}>
              {project.sourceUrl ? (
                <ProjectActionLink
                  href={project.sourceUrl}
                  label="View source"
                  className={styles.modalBtnSecondary}
                />
              ) : null}
              {project.link ? (
                <ProjectActionLink
                  href={project.link}
                  label={
                    project.link.includes("github.com")
                      ? "Open GitHub Repo"
                      : "Open Live Project"
                  }
                  className={styles.modalBtnPrimary}
                />
              ) : (
                <span className={styles.privateLabel}>
                  {project.linkLabel || "Private repo"}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  gridInView,
  onOpenModal,
}: {
  project: Project;
  index: number;
  gridInView: boolean;
  onOpenModal: (project: Project, slideIndex: number) => void;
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

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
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
        <div
          className={styles.imageWrap}
          onClick={() => onOpenModal(project, slideIndex)}
          role="button"
          tabIndex={0}
          aria-label={`Open ${project.name} full preview`}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenModal(project, slideIndex);
            }
          }}
        >
          <Image
            src={currentSlide.src}
            alt={currentSlide.alt}
            fill
            unoptimized
            className={styles.image}
          />

          <span className={styles.expandHint} aria-hidden="true">
            Expand ⤢
          </span>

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
            <h3 className={styles.title}>
              <button
                type="button"
                className={styles.titleBtn}
                onClick={() => onOpenModal(project, slideIndex)}
              >
                {project.name}
              </button>
            </h3>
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
              <button
                type="button"
                className={styles.inspectBtn}
                onClick={() => onOpenModal(project, slideIndex)}
              >
                Preview
              </button>

              {project.sourceUrl ? (
                <ProjectActionLink
                  href={project.sourceUrl}
                  label="Source"
                  className={styles.secondaryLink}
                />
              ) : null}

              {project.link ? (
                <ProjectActionLink
                  href={project.link}
                  label={
                    project.link.includes("github.com")
                      ? "View source"
                      : "View live"
                  }
                  className={styles.projectLink}
                />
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

interface ProjectsSectionProps {
  activeFilter?: ProjectCategory;
  onFilterChange?: (category: ProjectCategory) => void;
}

export default function ProjectsSection({
  activeFilter: controlledFilter,
  onFilterChange,
}: ProjectsSectionProps = {}) {
  const [internalFilter, setInternalFilter] = useState<ProjectCategory>("All");
  const activeFilter = controlledFilter ?? internalFilter;
  const [modalState, setModalState] = useState<{
    project: Project;
    slideIndex: number;
  } | null>(null);

  const handleFilterChange = (category: ProjectCategory) => {
    setInternalFilter(category);
    onFilterChange?.(category);
  };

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
              Analysis. Click any project to inspect full-res screens.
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
                  onClick={() => handleFilterChange(option.id)}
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
              key={`${activeFilter}-${project.id}`}
              project={project}
              index={index}
              gridInView={gridInView}
              onOpenModal={(proj, slide) =>
                setModalState({ project: proj, slideIndex: slide })
              }
            />
          ))}
        </div>
      </div>

      {modalState ? (
        <ProjectModal
          project={modalState.project}
          initialSlide={modalState.slideIndex}
          onClose={() => setModalState(null)}
        />
      ) : null}
    </section>
  );
}
