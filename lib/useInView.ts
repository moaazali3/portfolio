"use client";

import { useEffect, useRef, useState } from "react";

interface UseInViewOptions {
  /** How much of the element must be visible before it counts as in view. */
  threshold?: number;
}

/**
 * Reveals an element once, the first time it enters the viewport.
 *
 * The IntersectionObserver does the real work. A passive scroll/resize check
 * is kept as a fallback so content can never stay hidden if the observer
 * callback is missed. Reduced motion skips the wait entirely.
 */
export function useInView<T extends Element>({
  threshold = 0.3,
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === "undefined") return;
    const element = node;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }

    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }

    let active = true;
    let observer: IntersectionObserver | null = null;

    function check() {
      if (!active) return;
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) {
        reveal();
      }
    }

    function cleanup() {
      observer?.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    }

    function reveal() {
      if (!active) return;
      active = false;
      setInView(true);
      cleanup();
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) reveal();
      },
      { threshold }
    );

    observer.observe(element);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    check();

    return () => {
      active = false;
      cleanup();
    };
  }, [threshold]);

  return { ref, inView };
}
