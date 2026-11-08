"use client";

import React from "react";
import styles from "./Architectural3DCube.module.css";

export interface Architectural3DCubeProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
  subLabel?: string;
}

export default function Architectural3DCube({
  size = "md",
  className = "",
  label,
  subLabel,
}: Architectural3DCubeProps) {
  const sizeClass = size === "sm" ? styles.sizeSm : size === "lg" ? styles.sizeLg : styles.sizeMd;

  return (
    <div className={`${styles.cubeContainer} ${className}`} aria-hidden="true">
      <div className={`${styles.cubeWrapper} ${sizeClass}`}>
        <div className={styles.orbitRing} />
        <div className={styles.cubeCore} />
        <div className={`${styles.face} ${styles.face1}`} />
        <div className={`${styles.face} ${styles.face2}`} />
        <div className={`${styles.face} ${styles.face3}`} />
        <div className={`${styles.face} ${styles.face4}`} />
        <div className={`${styles.face} ${styles.face5}`} />
        <div className={`${styles.face} ${styles.face6}`} />
      </div>

      {label && (
        <div style={{ marginTop: "12px", textAlign: "center", userSelect: "none" }}>
          <div style={{ fontSize: "12px", fontFamily: "monospace", fontWeight: 700, color: "#0F172A" }}>
            {label}
          </div>
          {subLabel && (
            <div style={{ fontSize: "10px", fontFamily: "monospace", color: "#64748B", marginTop: "2px" }}>
              {subLabel}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
