"use client";

import React from "react";
import { useInView } from "@/lib/useInView";
import styles from "./TypedHeading.module.css";

interface TypedHeadingProps {
  text: string;
  className?: string;
}

/**
 * File-name label that types itself character by character.
 * The full text stays in the DOM and the box is sized from the start,
 * so nothing moves and no-JS readers still get the complete label.
 */
export default function TypedHeading({ text, className }: TypedHeadingProps) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.3 });

  const typingStyle = {
    "--type-duration": `${text.length * 45}ms`,
    "--chars": String(text.length),
  } as React.CSSProperties;

  return (
    <span
      ref={ref}
      className={`${styles.root}${className ? ` ${className}` : ""}`}
      data-in-view={inView ? "true" : "false"}
      aria-label={text}
    >
      <span className={styles.srOnly}>{text}</span>
      <span className={styles.sizer} aria-hidden="true">
        {text}
      </span>
      <span className={styles.typing} style={typingStyle} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
