"use client";

import { useEffect, useState } from "react";

export type QualityLevel = "low" | "high";

/**
 * Quality scaling hook that dynamically tunes WebGL render parameters
 * based on device capabilities and user accessibility preferences.
 */
export function useQuality(): QualityLevel {
  const [quality, setQuality] = useState<QualityLevel>("high");

  useEffect(() => {
    // 1. Accessibility: reduce graphics load if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setQuality("low");
      return;
    }

    // 2. Hardware heuristics: logical CPU cores and device pixel ratio
    const cores = navigator.hardwareConcurrency || 4;
    const dpr = window.devicePixelRatio || 1;

    // Mobile / coarse pointer check
    // (Future mobile detection: can expand with navigator.userAgentData / touch checks here)
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;

    if (cores < 4 || (isCoarse && dpr > 2.5)) {
      setQuality("low");
    } else {
      setQuality("high");
    }
  }, []);

  return quality;
}

