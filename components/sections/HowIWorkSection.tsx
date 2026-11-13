import React from "react";
import TypedHeading from "@/components/ui/TypedHeading";
import { PROCESS_STEPS } from "@/content/projects";
import styles from "./HowIWorkSection.module.css";

export default function HowIWorkSection() {
  return (
    <section
      id="how-i-work"
      aria-label="How I work"
      className={styles.section}
    >
      <div className={styles.inner}>
        <TypedHeading text="how-i-work.md" />

        <ol className={styles.steps}>
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.lead} className={styles.step}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className={styles.text}>
                <strong className={styles.lead}>{step.lead}</strong>{" "}
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
