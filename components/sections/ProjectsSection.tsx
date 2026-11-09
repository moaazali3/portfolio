"use client";

import React from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { PROJECTS } from "@/content/projects";
import styles from "./ProjectsSection.module.css";

const FALLBACK_ACCENT = "#059669";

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
                  <a
                    className={styles.imageLink}
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.name} project`}
                  >
                    <span className={styles.imageWrap}>
                      <Image
                        src={project.primaryImage.src}
                        alt={project.primaryImage.alt}
                        fill
                        sizes="(max-width: 720px) 100vw, (max-width: 1140px) 50vw, 540px"
                        className={styles.image}
                      />
                    </span>
                  </a>

                  <div className={styles.body}>
                    <div className={styles.titleRow}>
                      <h3 className={styles.title}>{project.name}</h3>
                      <a
                        className={styles.link}
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View project <span aria-hidden="true">↗</span>
                      </a>
                    </div>

                    <p className={styles.description}>{project.description}</p>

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
