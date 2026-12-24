import React from "react";
import TypedHeading from "@/components/ui/TypedHeading";
import { EXPERIENCE } from "@/content/projects";
import styles from "./ExperienceSection.module.css";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className={styles.section}
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.eyebrow}>
            <TypedHeading text="experience.ts" />
          </div>
          <h2 id="experience-heading" className={styles.heading}>
            Experience
          </h2>
          <p className={styles.subheading}>
            Client work and training behind the projects above.
          </p>
        </div>

        <ol className={styles.list}>
          {EXPERIENCE.map((item) => (
            <li key={item.id} className={styles.item}>
              <div className={styles.meta}>
                <span className={styles.period}>{item.period}</span>
              </div>
              <div className={styles.body}>
                <h3 className={styles.role}>
                  {item.role}
                  <span className={styles.org}> · {item.org}</span>
                </h3>
                <p className={styles.summary}>{item.summary}</p>
                <ul className={styles.highlights}>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
