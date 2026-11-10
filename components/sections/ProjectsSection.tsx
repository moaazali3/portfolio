"use client";

import React from "react";
import Image from "next/image";
import TypedHeading from "@/components/ui/TypedHeading";
import { useInView } from "@/lib/useInView";
import { PROJECTS } from "@/content/projects";
import styles from "./ProjectsSection.module.css";

const FALLBACK_ACCENT = "#059669";
const COUNT_DURATION = 900;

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
          const match = part.match(/^([\d.,]+)\s+(.+)$/);

          return (
            <React.Fragment key={part}>
              {index > 0 ? <span className={styles.statsSeparator}> · </span> : null}
              {match ? (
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
              <span className={styles.statsKey}>{key}:</span>{" "}
              <strong className={styles.statsValue}>{value.join(": ")}</strong>
            </React.Fragment>
          );
        })}
      </span>
    </p>
  );
}

export default function ProjectsSection() {
  const { ref: gridRef, inView: gridInView } = useInView<HTMLDivElement>({
    threshold: 0.15,
  });

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={styles.section}
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.eyebrow}>
            <TypedHeading text="projects.ts" />
          </div>
          <h2 id="projects-heading" className={styles.heading}>
            Projects
          </h2>
          <p className={styles.subheading}>
            Production systems I designed, built, and shipped myself.
          </p>
        </div>

        <div ref={gridRef} className={styles.grid}>
          {PROJECTS.map((project, index) => {
            // Always provide a safe fallback if a project has no sampled accent.
            const accent = project.accentColor || FALLBACK_ACCENT;

            return (
              <div
                key={project.id}
                className={styles.cardCell}
                data-visible={gridInView ? "true" : "false"}
                style={
                  {
                    "--card-delay": `${index * 120}ms`,
                  } as React.CSSProperties
                }
              >
                <article
                  className={styles.card}
                  style={{ "--accent": accent } as React.CSSProperties}
                >
                  <div className={styles.imageWrap}>
                    <Image
                      src={project.primaryImage.src}
                      alt={project.primaryImage.alt}
                      fill
                      sizes="(max-width: 720px) 100vw, (max-width: 1140px) 50vw, 540px"
                      className={styles.image}
                    />
                  </div>

                  <div className={styles.body}>
                    <div className={styles.titleRow}>
                      <h3 className={styles.title}>{project.name}</h3>
                      {project.badge ? (
                        <span className={styles.badge}>{project.badge}</span>
                      ) : null}
                    </div>

                    <p className={styles.description}>{project.description}</p>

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
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
