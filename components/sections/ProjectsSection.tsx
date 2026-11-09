"use client";

import React from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { PROJECTS } from "@/content/projects";
import styles from "./ProjectsSection.module.css";

const FALLBACK_ACCENT = "#059669";

function StatsLine({ stats, label }: { stats: string; label: string }) {
  return (
    <p className={styles.stats} aria-label={`${label} at a glance`}>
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
              <span>// 02</span>
              <span className={styles.eyebrowDivider}>:</span>
              <span>SELECTED WORK</span>
            </div>
            <h2 id="projects-heading" className={styles.heading}>
              Projects
            </h2>
            <p className={styles.subheading}>
              Production systems designed, built, and shipped end to end.
            </p>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {PROJECTS.map((project, idx) => {
            // Always provide a safe fallback if a project has no sampled accent.
            const accent = project.accentColor || FALLBACK_ACCENT;

            return (
              <Reveal
                key={project.id}
                delay={idx * 80}
                className={styles.cardCell}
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

                    <StatsLine stats={project.stats} label={project.name} />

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
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
