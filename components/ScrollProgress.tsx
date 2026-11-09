"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollProgress() {
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const el = lineRef.current;
    if (!el) return;

    // Set initial scale to 0
    gsap.set(el, { scaleX: 0, transformOrigin: "left center" });

    // Animate scaleX from 0 to 1 as the page scrolls from top to bottom
    const tween = gsap.to(el, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div
      ref={lineRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "2px",
        backgroundColor: "var(--accent)",
        zIndex: 10000,
        pointerEvents: "none",
      }}
    />
  );
}

