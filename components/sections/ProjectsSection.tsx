"use client";

import React from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { PROJECTS } from "@/content/projects";
import styles from "./ProjectsSection.module.css";

const FALLBACK_ACCENT = "#059669";

function StatsLine({
  stats,
  statsHover,
  label,
}: {
  stats: string;
  statsHover: string;
  label: string;
}) {
  return (
    <p className={styles.stats} aria-label={`${label} at a glance`}>
      <span className={styles.statsDefault}>
        {stats.split(" · ").map((part, index) => {
          const match = part.match(/^([\d.,]+)\s+(.+)$/);

          return (
            <React.Fragment key={part}>
              {index > 0 ? <span className={styles.statsSeparator}> · </span> : null}
              {match ? (
                <>
                  <strong className={styles.statsValue}>{match[1]}</strong>{" "}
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
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={styles.section}
    >
      <div className={styles.inner}>
        <Reveal>
          <div className={styles.header}>
            <div className={styles.eyebrow}>
              <span>projects.ts</span>
            </div>
            <h2 id="projects-heading" className={styles.heading}>
              Projects
            </h2>
            <p className={styles.subheading}>
              Production systems I designed, built, and shipped myself.
            </p>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {PROJECTS.map((project) => {
            // Always provide a safe fallback if a project has no sampled accent.
            const accent = project.accentColor || FALLBACK_ACCENT;

            return (
              <div key={project.id} className={styles.cardCell}>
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
