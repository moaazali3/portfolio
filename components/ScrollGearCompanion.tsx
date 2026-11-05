"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { forgeState } from "@/lib/forgeState";

export default function ScrollGearCompanion() {
  const [active, setActive] = useState<boolean>(false);
  const [isSlotted, setIsSlotted] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [rotation, setRotation] = useState<number>(0);

  useEffect(() => {
    // Check initial forge state
    setActive(forgeState.isForgeComplete());
    setIsSlotted(forgeState.isGearSlotted());

    const unsubscribe = forgeState.subscribe(() => {
      setActive(forgeState.isForgeComplete());
      setIsSlotted(forgeState.isGearSlotted());
    });

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const progress = Math.min(1, Math.max(0, window.scrollY / totalHeight));
      setScrollProgress(progress);
      setRotation(window.scrollY * 0.35);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      unsubscribe();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!active) {
    return null;
  }

  // Calculate vertical position down the viewport [12vh to 88vh]
  const topPercent = 12 + scrollProgress * 76;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        right: "clamp(12px, 2vw, 28px)",
        top: `${topPercent}vh`,
        transform: `translateY(-50%) rotate(${rotation}deg) scale(${isSlotted ? 0.7 : 1})`,
        opacity: isSlotted ? 0 : 1,
        zIndex: 9991,
        pointerEvents: "none",
        width: "28px",
        height: "28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        filter: "drop-shadow(0 0 8px rgba(255, 106, 31, 0.5))",
        transition: "top 0.1s ease-out, opacity 0.4s ease, transform 0.4s ease",
      }}
    >
      <Image
        src="/logo-mark.svg"
        alt=""
        width={28}
        height={28}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  );
}
