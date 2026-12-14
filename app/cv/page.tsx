"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CONTACT_INFO,
  CV_CONTENT,
  CvTrackId,
  PROJECTS,
} from "@/content/projects";
import styles from "./cv.module.css";

const TRACK_ORDER: CvTrackId[] = ["general", "backend", "flutter", "data"];

export default function CvPage() {
  const [trackId, setTrackId] = useState<CvTrackId>("backend");

  const track = CV_CONTENT.tracks[trackId];

  const projects = useMemo(() => {
    const filtered = track.projectIds
      ? track.projectIds
          .map((id) => PROJECTS.find((project) => project.id === id))
          .filter((project) => project !== undefined)
      : track.projectFilter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.categories.includes(track.projectFilter as "Web" | "Mobile" | "Data"));
    return filtered.slice(0, track.maxProjects);
  }, [track]);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className={styles.wrapper}>
      {/* Screen-only toolbar (auto-hidden when printing / saving PDF) */}
      <div className={styles.toolbar}>
        <div className={styles.toolbarInner}>
          <Link href="/" className={styles.backLink}>
            ← Back to Portfolio
          </Link>

          <div className={styles.trackSwitch} role="group" aria-label="CV track version">
            {TRACK_ORDER.map((id) => {
              const t = CV_CONTENT.tracks[id];
              const active = id === trackId;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTrackId(id)}
                  className={`${styles.trackBtn} ${active ? styles.trackBtnActive : ""}`}
                  aria-pressed={active}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className={styles.printBtn}
          >
            Download / Print PDF ↓
          </button>
        </div>
      </div>

      {/* Printable A4 CV Sheet — 100% driven by content/projects.ts */}
      <article className={styles.sheet}>
        <header className={styles.header}>
          <h1 className={styles.name}>{CV_CONTENT.fullName}</h1>
          <p className={styles.title}>{track.title}</p>
          <div className={styles.contactRow}>
            <span>{CONTACT_INFO.location}</span>
            <span>·</span>
            <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
            <span>·</span>
            <a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}>
              {CONTACT_INFO.phone}
            </a>
            <span>·</span>
            <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer">
              linkedin.com/in/moaaz-ali-ali
            </a>
            <span>·</span>
            <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer">
              github.com/moaazali3
            </a>
          </div>
        </header>

        <div className={styles.body}>
          {/* Summary */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Professional Summary</h2>
            <p className={styles.summary}>{track.summary}</p>
          </section>

          {/* Skills */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Technical Skills</h2>
            <div className={styles.skillsGrid}>
              {track.skills.map((s) => (
                <div key={s.group} className={styles.skillRow}>
                  <strong>{s.group}:</strong> {s.items}
                </div>
              ))}
            </div>
          </section>

          {/* Projects (Pulled live from PROJECTS in content/projects.ts) */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Selected Projects</h2>
            {projects.map((p) => {
              const displayLink =
                p.link && !p.link.startsWith("/")
                  ? p.link
                  : p.sourceUrl || undefined;
              const shortLink = displayLink
                ? displayLink.replace(/^https?:\/\//, "").replace(/\/$/, "")
                : null;

              return (
                <div key={p.id} className={styles.item}>
                  <div className={styles.itemHeader}>
                    <div className={styles.itemTitle}>
                      {p.name}
                      {p.badge ? (
                        <span className={styles.inlineBadge}>{p.badge}</span>
                      ) : null}
                      {displayLink && shortLink ? (
                        <a
                          href={displayLink}
                          target="_blank"
                          rel="noreferrer"
                          className={styles.liveLink}
                        >
                          ↗ {shortLink}
                        </a>
                      ) : null}
                    </div>
                    <span className={styles.itemDate}>{p.period}</span>
                  </div>

                  <div className={styles.techPills}>
                    {p.techStack.map((tech) => (
                      <span key={tech} className={styles.pill}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className={styles.bullets}>
                    <li>
                      <strong>{trackId === "backend" ? "Backend Implementation:" : "Architecture and Engine:"}</strong> {p.engine}
                    </li>
                    {trackId === "backend" ? (
                      <li><strong>Project Scope:</strong> {p.stats}</li>
                    ) : (
                      <li>
                        <strong>Product &amp; Surface:</strong> {p.surface}{" "}
                        <span className={styles.statsInline}>({p.stats})</span>
                      </li>
                    )}
                  </ul>
                </div>
              );
            })}
          </section>

          {/* Education */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Education</h2>
            <div className={styles.item}>
              <div className={styles.itemHeader}>
                <div className={styles.itemTitle}>{CV_CONTENT.degree}</div>
                <span className={styles.itemDate}>{CV_CONTENT.graduationDate}</span>
              </div>
              <div className={styles.itemOrg}>{CV_CONTENT.institution}</div>
              <p className={styles.coursework}>
                <strong>Relevant Coursework:</strong> {CV_CONTENT.coursework}
              </p>
            </div>
          </section>

          {/* Training & Awards */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Training &amp; Awards</h2>
            {CV_CONTENT.training.map((tr) => (
              <div key={tr.title} className={styles.item}>
                <div className={styles.itemHeader}>
                  <div className={styles.itemTitle}>
                    {tr.title}
                    {tr.award ? (
                      <span className={styles.awardBadge}>{tr.award}</span>
                    ) : null}
                  </div>
                  <span className={styles.itemDate}>{tr.period}</span>
                </div>
                <div className={styles.itemOrg}>{tr.org}</div>
                <ul className={styles.bullets}>
                  <li>{tr.bullet}</li>
                </ul>
              </div>
            ))}
          </section>
        </div>
      </article>
    </div>
  );
}
