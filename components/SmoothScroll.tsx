"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Module-level reference to control Lenis scrolling externally (e.g. locking during intro)
let lenisInstance: Lenis | null = null;

export function stopScroll() {
  if (lenisInstance) {
    lenisInstance.stop();
  }
  if (typeof document !== "undefined") {
    document.body.style.overflow = "hidden";
  }
}

export function startScroll() {
  if (lenisInstance) {
    lenisInstance.start();
  }
  if (typeof document !== "undefined") {
    document.body.style.overflow = "";
  }
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Respect prefers-reduced-motion AND skip Lenis + 60fps GSAP ticker on touch/mobile devices
    // so mobile browsers use hardware-accelerated native momentum scrolling with zero JS overhead.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer = window.matchMedia(
      "(hover: none), (pointer: coarse)"
    ).matches;
    if (prefersReducedMotion || isCoarsePointer) {
      return;
    }

    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis with ~0.1 lerp, leaving native touch scrolling untouched
    const lenis = new Lenis({
      lerp: 0.1,
      syncTouch: false,
    });
    lenisInstance = lenis;

    // Keep GSAP ScrollTrigger in sync on Lenis scroll events
    lenis.on("scroll", ScrollTrigger.update);

    // Single unified animation loop: update Lenis inside GSAP ticker
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // Cleanup on unmount
    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  return <>{children}</>;
}
