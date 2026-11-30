"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import styles from "./Hero.module.css";
import { tokenizeCode } from "./heroTokens";
import type { CodeLang, TokenKind } from "./heroTokens";
import { CONTACT_INFO } from "@/content/projects";

type Stage = 0 | 1 | 2 | 3;
type CursorPhase = "idle" | "gliding" | "clicking";
type PersonaIndex = 0 | 1 | 2;

function BrandLogo({ persona }: { persona: PersonaIndex }) {
  if (persona === 0) {
    // Official .NET Purple Brand Mark
    return (
      <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#512BD4" />
        <text
          x="24"
          y="30"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, system-ui, sans-serif"
          fontWeight="800"
          fontSize="16"
          letterSpacing="-0.5"
        >
          .NET
        </text>
      </svg>
    );
  }
  if (persona === 1) {
    // Official Flutter Geometric Wing Mark
    return (
      <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#0B2239" />
        <path d="M26.5 9L12 23.5L16.5 28L35.5 9H26.5Z" fill="#54C5F8" />
        <path d="M26.5 22.5L18.8 30.2L23.3 34.7L35.5 22.5H26.5Z" fill="#54C5F8" />
        <path d="M18.8 30.2L23.3 34.7L28 32.3L23.5 27.8L18.8 30.2Z" fill="#01579B" />
        <path d="M23.3 34.7L27.8 39.2H36.8L28 30.4L23.3 34.7Z" fill="#29B6F6" />
      </svg>
    );
  }
  // Official Power BI / Data Analytics Ascending Gold Bars Mark
  return (
    <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="10" fill="#231B08" />
      <rect x="11" y="25" width="7" height="14" rx="2" fill="#C87E0E" />
      <rect x="20.5" y="18" width="7" height="21" rx="2" fill="#E6AD10" />
      <rect x="30" y="10" width="7" height="29" rx="2" fill="#F2C811" />
    </svg>
  );
}

const DARK_PERSONAS: Record<
  PersonaIndex,
  {
    id: string;
    label: string;
    role: string;
    stack: string[];
    summary: string;
    accent: string;
    siteAccent: string;
    beamColor: string;
    darkBg: string;
    darkBorder: string;
    pillBg: string;
  }
> = {
  0: {
    id: "dotnet",
    label: ".NET",
    role: "BACKEND & SYSTEMS ENGINEER",
    stack: ["C#", ".NET 10", "ASP.NET Core", "Clean Arch", "SQL Server", "SignalR"],
    summary:
      "Multi-tenant SaaS platforms, 4-layer Clean Architecture, CQRS pipelines, real-time SignalR hubs, and automated integration testing.",
    accent: "#A78BFA",
    siteAccent: "#512BD4",
    beamColor: "#8B5CF6",
    darkBg: "linear-gradient(145deg, #130E24 0%, #0B0A14 100%)",
    darkBorder: "rgba(139, 92, 246, 0.45)",
    pillBg: "rgba(81, 43, 212, 0.24)",
  },
  1: {
    id: "flutter",
    label: "Flutter",
    role: "FLUTTER MOBILE DEVELOPER",
    stack: ["Flutter", "Dart", "BLoC", "Drift SQLite", "Offline-First", "RTL / LTR"],
    summary:
      "Offline-first Arabic & English Android/iOS apps with exact lock-screen alarms, multi-role RBAC portals, and resilient 401 JWT auto-refresh.",
    accent: "#54C5F8",
    siteAccent: "#0284C7",
    beamColor: "#38BDF8",
    darkBg: "linear-gradient(145deg, #08182B 0%, #070E1A 100%)",
    darkBorder: "rgba(84, 197, 248, 0.42)",
    pillBg: "rgba(2, 132, 199, 0.22)",
  },
  2: {
    id: "data",
    label: "Data Analysis",
    role: "DATA ANALYST & BI DEVELOPER",
    stack: ["Python", "SQL", "Power BI", "Tableau", "DAX", "Statistics"],
    summary:
      "DEPI Best Project Award winner — turning raw data into Star-Schema BI ecosystems, SQL window analytics, and statistical hypothesis tests.",
    accent: "#F2C811",
    siteAccent: "#D97706",
    beamColor: "#F2C811",
    darkBg: "linear-gradient(145deg, #1C1608 0%, #0E0C07 100%)",
    darkBorder: "rgba(242, 200, 17, 0.42)",
    pillBg: "rgba(242, 200, 17, 0.16)",
  },
};

const STAGES = [
  {
    label: "v1",
    code: `<main>
  <h1>MOAAZ ALI</h1>
  <img
    src="/moaaz_portrait.jpg"
    alt="Moaaz Ali"
    width="120"
    height="120"
  />
  <p>Software Engineer</p>
  <p>I build the whole product, from the engine to the surface.</p>
</main>`,
  },
  {
    label: "v2",
    code: `.hero {
  display: flex; flex-direction: column;
  align-items: flex-start; gap: 20px;
  padding: 40px; color: #0f172a;
  font-family: Inter, sans-serif;
}
.hero img {
  width: 120px; height: 120px;
  border-radius: 10px; object-fit: cover;
}
.hero h1 {
  margin: 0; font-size: 3.25rem;
  line-height: 1; letter-spacing: -0.035em;
}
.hero .role { color: #059669; font-weight: 700; }
.hero .tagline { color: #475569; line-height: 1.6; }`,
  },
  {
    label: "v3",
    code: `import { useEffect, useRef, useState } from "react";

interface BinaryBit {
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  char: "0" | "1";
  color: string;
  size: number;
  delay: number;
  duration: number;
}

const PALETTE = {
  portrait: ["#0f172a", "#334155", "#475569", "#64748b"],
  roleBlue: ["#2563eb", "#3b82f6", "#1d4ed8", "#60a5fa"],
  action:   ["#0f172a", "#1e293b", "#334155"],
};

function spawnCircleRing(cx: number, cy: number, r: number, w: number): BinaryBit[] {
  return Array.from({ length: 42 }, (_, i) => {
    const angle = (i / 42) * Math.PI * 2;
    const fromLeft = i % 2 === 0;
    return {
      startX: fromLeft ? -24 - Math.random() * 80 : w + 24 + Math.random() * 80,
      startY: cy + (Math.random() - 0.5) * 140,
      targetX: cx + Math.cos(angle) * r,
      targetY: cy + Math.sin(angle) * r,
      char: i % 2 === 0 ? "1" : "0",
      color: PALETTE.portrait[i % PALETTE.portrait.length],
      size: 11,
      delay: Math.random() * 0.14,
      duration: 0.65,
    };
  });
}

function spawnRoleStream(x: number, y: number, len: number, w: number): BinaryBit[] {
  return Array.from({ length: 36 }, (_, i) => ({
    startX: i % 2 === 0 ? -30 - Math.random() * 90 : w + 30 + Math.random() * 90,
    startY: y + (Math.random() - 0.5) * 90,
    targetX: x + (i / 35) * len,
    targetY: y + (Math.random() - 0.5) * 8,
    char: Math.random() > 0.5 ? "1" : "0",
    color: PALETTE.roleBlue[i % PALETTE.roleBlue.length],
    size: 11.5,
    delay: 0.12 + Math.random() * 0.18,
    duration: 0.68,
  }));
}

function spawnActionBits(x: number, y: number, bw: number, w: number): BinaryBit[] {
  return Array.from({ length: 36 }, (_, i) => ({
    startX: i % 2 === 0 ? -30 - Math.random() * 90 : w + 30 + Math.random() * 90,
    startY: y + (Math.random() - 0.5) * 90,
    targetX: x + Math.random() * bw,
    targetY: y + Math.random() * 36,
    char: Math.random() > 0.5 ? "1" : "0",
    color: PALETTE.action[i % PALETTE.action.length],
    size: 11,
    delay: 0.24 + Math.random() * 0.2,
    duration: 0.7,
  }));
}

export function Hero() {
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const bits = [
      ...spawnCircleRing(110, 110, 66, 560),
      ...spawnRoleStream(44, 198, 170, 560),
      ...spawnActionBits(44, 344, 145, 560),
    ];
    let frame = requestAnimationFrame(function tick(t) {
      renderBits(ctx, bits, t);
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="hero hero--v3">
      <canvas ref={canvasRef} className="binary-layer" />
      <img className="portrait portrait--circle" src="/moaaz_portrait.jpg" />
      <p className="role role--blue">Software Engineer</p>
      <h1 className="name">MOAAZ ALI</h1>
      <Actions onCopy={() => setCopied(true)} copied={copied} />
    </section>
  );
}`,
  },
  {
    label: "v4",
    code: "",
  },
] as const;

const STAGE_FILES: ReadonlyArray<{ file: string; lang: CodeLang }> = [
  { file: "index.html", lang: "HTML" },
  { file: "styles.css", lang: "CSS" },
  { file: "App.tsx", lang: "TSX" },
];

const TOKEN_CLASS: Record<TokenKind, string> = {
  plain: styles.tokPlain,
  punct: styles.tokPunct,
  tag: styles.tokTag,
  attr: styles.tokAttr,
  string: styles.tokString,
  keyword: styles.tokKeyword,
  number: styles.tokNumber,
  comment: styles.tokComment,
  prop: styles.tokProp,
  value: styles.tokValue,
  selector: styles.tokSelector,
};

function endOf(code: string, startMarker: string, endMarker: string): number {
  const start = code.indexOf(startMarker);
  if (start === -1) return Number.POSITIVE_INFINITY;

  const end = code.indexOf(endMarker, start);
  return end === -1 ? Number.POSITIVE_INFINITY : end + endMarker.length;
}

const V1_REVEAL = {
  name: endOf(STAGES[0].code, "<h1>", "</h1>"),
  photo: endOf(STAGES[0].code, "<img", "/>"),
  title: endOf(STAGES[0].code, "<p>Software Engineer", "</p>"),
  tagline: endOf(STAGES[0].code, "<p>I build", "</p>"),
} as const;

const TIMING = [
  { type: 1500, hold: 200 },
  { type: 1200, hold: 200 },
  { type: 1850, hold: 100 },
] as const;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface BinaryBit {
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  char: string;
  color: string;
  size: number;
  delay: number;
  duration: number;
}

import type { SiteTheme } from "@/app/page";

interface HeroProps {
  siteTheme?: SiteTheme;
  onExploreProjects?: () => void;
  onThemeChange?: (theme: SiteTheme) => void;
}

const PERSONA_TO_THEME: Record<PersonaIndex, SiteTheme> = {
  0: "dotnet",
  1: "flutter",
  2: "data",
};

export default function Hero({
  siteTheme,
  onExploreProjects,
  onThemeChange,
}: HeroProps) {
  const [stage, setStage] = useState<Stage>(0);
  const [progress, setProgress] = useState(0);
  const [typedCode, setTypedCode] = useState("");
  const [auto, setAuto] = useState(true);
  const [complete, setComplete] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [motionReady, setMotionReady] = useState(false);
  const [copied, setCopied] = useState(false);

  // v3 execution state
  const [v3Executed, setV3Executed] = useState(false);
  const [cursorPhase, setCursorPhase] = useState<CursorPhase>("idle");
  const [runPressed, setRunPressed] = useState(false);

  // v4 states: editor exit -> centered 180° Light Front / Dark Brand Back flip card (sticky once activated!)
  const [editorExiting, setEditorExiting] = useState(false);
  const [editorUnmounted, setEditorUnmounted] = useState(false);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [persona, setPersona] = useState<PersonaIndex>(0);

  const codeRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverDwellRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Refs for v3 binary convergence
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const roleRef = useRef<HTMLParagraphElement | null>(null);
  const taglineRef = useRef<HTMLParagraphElement | null>(null);
  const binaryFrameRef = useRef<number | null>(null);

  // Sync ENTIRE site theme + Projects filter whenever flipped in v4 (stays locked on scroll!)
  useEffect(() => {
    if (!onThemeChange) return;
    if (stage === 3 && cardFlipped) {
      onThemeChange(PERSONA_TO_THEME[persona]);
    } else if (stage < 3) {
      onThemeChange("light");
    }
  }, [persona, stage, cardFlipped, onThemeChange]);

  // Sync Hero card only when siteTheme actually changes from outside (e.g. clicking filter in ProjectsSection)
  const prevSiteThemeRef = useRef<SiteTheme | undefined>(siteTheme);
  useEffect(() => {
    if (prevSiteThemeRef.current === siteTheme) return;
    prevSiteThemeRef.current = siteTheme;

    if (siteTheme === "light") {
      setCardFlipped(false);
    } else if (siteTheme && stage === 3) {
      const idx: PersonaIndex =
        siteTheme === "dotnet" ? 0 : siteTheme === "flutter" ? 1 : 2;
      setPersona(idx);
      setCardFlipped(true);
    }
  }, [siteTheme, stage]);

  useIsomorphicLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyPreference = () => {
      setReducedMotion(media.matches);

      if (media.matches) {
        setAuto(false);
        setComplete(true);
        setV3Executed(true);
        setEditorExiting(true);
        setEditorUnmounted(true);
        setStage(3);
        setProgress(1);
        setTypedCode(STAGES[2].code);
      }

      setMotionReady(true);
    };

    applyPreference();
    media.addEventListener("change", applyPreference);

    return () => media.removeEventListener("change", applyPreference);
  }, []);

  const enterV4 = useCallback(() => {
    setStage(3);
    setV3Executed(true);
    setComplete(true);
    setCursorPhase("idle");
    setCardFlipped(false);

    if (reducedMotion) {
      setEditorExiting(true);
      setEditorUnmounted(true);
      return;
    }

    setEditorExiting(true);
    setTimeout(() => {
      setEditorUnmounted(true);
    }, 440);
  }, [reducedMotion]);

  // Smooth mouse entry -> 180° flip to Dark Brand Back; stays LOCKED on scroll so it never flashes white!
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (stage !== 3) return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const targetZone: PersonaIndex = relX < 0.33 ? 0 : relX < 0.67 ? 1 : 2;

    if (!cardFlipped) {
      setPersona(targetZone);
      setCardFlipped(true);
      return;
    }

    if (targetZone !== persona) {
      if (hoverDwellRef.current) clearTimeout(hoverDwellRef.current);
      hoverDwellRef.current = setTimeout(() => {
        setPersona(targetZone);
      }, 65);
    }
  };

  const handleCardMouseLeave = () => {
    // Only cancel pending zone switch — NEVER reset to Light Mode on mouseleave/scroll!
    if (hoverDwellRef.current) clearTimeout(hoverDwellRef.current);
  };

  const triggerV3BinaryStreams = useCallback(() => {
    if (reducedMotion) return;
    const viewport = viewportRef.current;
    const canvas = canvasRef.current;
    if (!viewport || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (binaryFrameRef.current) cancelAnimationFrame(binaryFrameRef.current);

    const vpRect = viewport.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = vpRect.width;
    const height = vpRect.height;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const relBox = (
      el: HTMLElement | null,
      fallback: { x: number; y: number; w: number; h: number }
    ) => {
      if (!el) return fallback;
      const r = el.getBoundingClientRect();
      return {
        x: r.left - vpRect.left,
        y: r.top - vpRect.top,
        w: r.width,
        h: r.height,
      };
    };

    const portraitBox = relBox(portraitRef.current, { x: 44, y: 44, w: 132, h: 132 });
    const roleBox = relBox(roleRef.current, { x: 44, y: 196, w: 180, h: 18 });
    const tagBox = relBox(taglineRef.current, { x: 44, y: 300, w: 260, h: 40 });
    const btnBox = {
      x: tagBox.x,
      y: tagBox.y + tagBox.h + 44,
      w: 145,
      h: 36,
    };

    const bits: BinaryBit[] = [];

    const pCx = portraitBox.x + portraitBox.w / 2;
    const pCy = portraitBox.y + portraitBox.h / 2;
    const pRadius = Math.max(portraitBox.w, 120) / 2;
    const portraitPalette = ["#0f172a", "#334155", "#475569", "#64748b"];

    for (let i = 0; i < 42; i++) {
      const angle = (i / 42) * Math.PI * 2;
      const fromLeft = i % 2 === 0;
      bits.push({
        startX: fromLeft ? -16 - Math.random() * 90 : width + 16 + Math.random() * 90,
        startY: pCy + (Math.random() - 0.5) * 140,
        targetX: pCx + Math.cos(angle) * pRadius,
        targetY: pCy + Math.sin(angle) * pRadius,
        char: i % 2 === 0 ? "1" : "0",
        color: portraitPalette[i % portraitPalette.length],
        size: 10 + Math.random() * 3,
        delay: Math.random() * 0.14,
        duration: 0.62 + Math.random() * 0.22,
      });
    }

    const bluePalette = ["#2563eb", "#3b82f6", "#1d4ed8", "#60a5fa"];
    for (let i = 0; i < 36; i++) {
      const fromLeft = i % 2 === 0;
      const ratio = i / 35;
      bits.push({
        startX: fromLeft ? -16 - Math.random() * 110 : width + 16 + Math.random() * 110,
        startY: roleBox.y + roleBox.h / 2 + (Math.random() - 0.5) * 90,
        targetX: roleBox.x + ratio * Math.max(roleBox.w, 165),
        targetY: roleBox.y + roleBox.h / 2 + (Math.random() - 0.5) * 10,
        char: Math.random() > 0.5 ? "1" : "0",
        color: bluePalette[i % bluePalette.length],
        size: 10.5 + Math.random() * 3,
        delay: 0.12 + Math.random() * 0.18,
        duration: 0.65 + Math.random() * 0.22,
      });
    }

    const navyPalette = ["#0f172a", "#1e293b", "#334155"];
    for (let i = 0; i < 36; i++) {
      const fromLeft = i % 2 === 0;
      bits.push({
        startX: fromLeft ? -16 - Math.random() * 110 : width + 16 + Math.random() * 110,
        startY: btnBox.y + btnBox.h / 2 + (Math.random() - 0.5) * 100,
        targetX: btnBox.x + Math.random() * btnBox.w,
        targetY: btnBox.y + Math.random() * btnBox.h,
        char: Math.random() > 0.5 ? "1" : "0",
        color: navyPalette[i % navyPalette.length],
        size: 10.5 + Math.random() * 3,
        delay: 0.24 + Math.random() * 0.2,
        duration: 0.68 + Math.random() * 0.22,
      });
    }

    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, width, height);

      let anyAlive = false;

      for (const b of bits) {
        const localT = (elapsed - b.delay) / b.duration;
        if (localT < 0) {
          anyAlive = true;
          continue;
        }

        const clamped = Math.min(1, localT);
        const eased = 1 - Math.pow(1 - clamped, 3);
        const x = b.startX + (b.targetX - b.startX) * eased;
        const y = b.startY + (b.targetY - b.startY) * eased;

        let alpha = 0;
        if (localT < 0.15) {
          alpha = localT / 0.15;
        } else if (localT <= 1.0) {
          alpha = 0.92;
        } else if (localT < 1.38) {
          alpha = Math.max(0, 1 - (localT - 1.0) / 0.38);
        }

        if (alpha > 0.01) {
          anyAlive = true;
          if (localT < 0.92 && Math.random() < 0.12) {
            b.char = b.char === "1" ? "0" : "1";
          }
          ctx.font = `700 ${b.size}px "JetBrains Mono", monospace`;
          ctx.fillStyle = b.color;
          ctx.globalAlpha = alpha;
          ctx.fillText(b.char, x, y);
        }
      }

      ctx.globalAlpha = 1;

      if (anyAlive && elapsed < 1.8) {
        binaryFrameRef.current = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, width, height);
        binaryFrameRef.current = null;
      }
    };

    binaryFrameRef.current = requestAnimationFrame(animate);
  }, [reducedMotion]);

  const handleRunV3 = useCallback(() => {
    setRunPressed(true);
    setV3Executed(true);
    triggerV3BinaryStreams();
    setTimeout(() => setRunPressed(false), 180);
  }, [triggerV3BinaryStreams]);

  useEffect(() => {
    if (stage !== 2 && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
    return () => {
      if (binaryFrameRef.current) cancelAnimationFrame(binaryFrameRef.current);
    };
  }, [stage]);

  useEffect(() => {
    if (!motionReady || !auto || reducedMotion || stage === 3) return;

    const fullCode = STAGES[stage].code;
    const timing = TIMING[stage];

    let frame = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let cancelled = false;
    const startedAt = performance.now();

    if (stage === 2) {
      setV3Executed(false);
      setCursorPhase("idle");
    }

    setTypedCode(fullCode.slice(0, 1));

    const tick = (now: number) => {
      if (cancelled) return;

      const nextProgress = Math.min(1, (now - startedAt) / timing.type);
      setProgress(nextProgress);
      setTypedCode(fullCode.slice(0, Math.round(nextProgress * fullCode.length)));

      if (nextProgress < 1) {
        frame = requestAnimationFrame(tick);
        return;
      }

      setTypedCode(fullCode);

      if (stage < 2) {
        timers.push(
          setTimeout(() => {
            if (cancelled) return;
            setProgress(0);
            setTypedCode("");
            setStage((current) => (current + 1) as Stage);
          }, timing.hold)
        );
      } else {
        timers.push(
          setTimeout(() => {
            if (cancelled) return;
            setCursorPhase("gliding");
          }, 80)
        );
        timers.push(
          setTimeout(() => {
            if (cancelled) return;
            setCursorPhase("clicking");
            handleRunV3();
          }, 520)
        );
        timers.push(
          setTimeout(() => {
            if (cancelled) return;
            setCursorPhase("idle");
          }, 860)
        );
        timers.push(
          setTimeout(() => {
            if (cancelled) return;
            enterV4();
          }, 1950)
        );
      }
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, [auto, motionReady, reducedMotion, stage, handleRunV3, enterV4]);

  useEffect(() => {
    const panel = codeRef.current;
    if (panel) panel.scrollTop = panel.scrollHeight;
  }, [typedCode]);

  useEffect(() => {
    const panel = codeRef.current;
    if (panel) panel.scrollLeft = 0;
  }, [stage]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (hoverDwellRef.current) clearTimeout(hoverDwellRef.current);
    };
  }, []);

  const selectStage = (next: Stage) => {
    setAuto(false);
    setCursorPhase("idle");
    if (next === 3) {
      enterV4();
      return;
    }
    setEditorExiting(false);
    setEditorUnmounted(false);
    setCardFlipped(false);
    setStage(next);
    setProgress(1);
    setTypedCode(STAGES[next].code);
    if (next === 2) {
      setV3Executed(true);
      setComplete(false);
      if (!reducedMotion) {
        requestAnimationFrame(() => triggerV3BinaryStreams());
      }
    } else {
      setV3Executed(false);
      setComplete(false);
    }
  };

  const skipToFinal = () => {
    setAuto(false);
    enterV4();
  };

  const replay = () => {
    if (reducedMotion) return;

    setAuto(true);
    setComplete(false);
    setV3Executed(false);
    setEditorExiting(false);
    setEditorUnmounted(false);
    setCardFlipped(false);
    setCursorPhase("idle");
    setPersona(0);
    setStage(0);
    setProgress(0);
    setTypedCode("");
    onThemeChange?.("light");
  };

  const handleProjectsClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onExploreProjects) return;
    event.preventDefault();
    onExploreProjects();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  const isV4 = stage === 3;
  const darkTheme = DARK_PERSONAS[persona];

  const isV2 = stage >= 1;
  const v2Type = stage >= 2 || (stage === 1 && progress >= 0.14);
  const v2Layout = stage >= 2 || (stage === 1 && progress >= 0.42);

  const v3Photo = (stage === 2 && v3Executed) || isV4;
  const v3Type = (stage === 2 && v3Executed) || isV4;
  const v3Interactive = stage === 2 && v3Executed;
  const v3Done = (stage === 2 && v3Executed) || isV4;

  const pageClassName = [
    styles.page,
    isV2 && styles.v2,
    v2Type && styles.v2Type,
    v2Layout && styles.v2Layout,
    stage === 2 && v3Executed && styles.v3,
    v3Photo && styles.v3Photo,
    v3Type && styles.v3Type,
    v3Done && styles.v3Done,
  ]
    .filter(Boolean)
    .join(" ");

  const visibleCharacters =
    stage === 0 ? typedCode.length : Number.POSITIVE_INFINITY;
  const showName = visibleCharacters >= V1_REVEAL.name;
  const showPhoto = visibleCharacters >= V1_REVEAL.photo;
  const showTitle = visibleCharacters >= V1_REVEAL.title;
  const showTagline = visibleCharacters >= V1_REVEAL.tagline;

  const revealClassName = (visible: boolean) =>
    [styles.reveal, visible && styles.revealed].filter(Boolean).join(" ");

  const isTyping = auto && !reducedMotion && stage < 3 && progress < 1;
  const codeStageIdx = stage < 3 ? stage : 2;
  const lang = STAGE_FILES[codeStageIdx].lang;
  const tokenLines = React.useMemo(
    () => tokenizeCode(typedCode, lang),
    [typedCode, lang]
  );
  const cursorLine = tokenLines.length;
  const cursorColumn =
    tokenLines[cursorLine - 1].reduce(
      (total, token) => total + token.text.length,
      0
    ) + 1;

  return (
    <section
      id="hero"
      aria-labelledby="hero-name"
      className={styles.hero}
    >
      <div
        className={`${styles.shell} ${editorUnmounted ? styles.shellCentered : ""}`}
      >
        <div
          className={`${styles.stageColumn} ${isV4 ? styles.stageColumnV4 : ""}`}
        >
          {/* Real 180° 3D Flip Scene: Front = Light Software Engineer, Back = Dark Mode Brand Faces */}
          <div
            className={`${styles.flipScene} ${isV4 ? styles.flipSceneV4 : ""}`}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
          >
            <div
              className={`${styles.flipInner} ${
                isV4 && cardFlipped ? styles.flipInnerFlipped : ""
              }`}
            >
              {/* ================= FRONT FACE (Always Light Mode Software Engineer) ================= */}
              <div className={`${styles.flipFace} ${styles.flipFront}`}>
                <div className={styles.browser}>
                  <div className={styles.browserBar}>
                    <div className={styles.browserDots} aria-hidden="true">
                      <span className={styles.browserDot} />
                      <span className={styles.browserDot} />
                      <span className={styles.browserDotAccent} />
                    </div>

                    {isV4 ? (
                      <span className={styles.frontHint}>
                        Hover to inspect stacks · .NET / Flutter / Data
                      </span>
                    ) : (
                      <a
                        href="#projects"
                        className={`${styles.persistentCta} link-group`}
                        onClick={handleProjectsClick}
                      >
                        <span className="text-link">View projects</span>{" "}
                        <span className="arrow arrow-down" aria-hidden="true">
                          ↓
                        </span>
                      </a>
                    )}
                  </div>

                  <div
                    className={`${styles.viewport} ${isV4 ? styles.viewportV4 : ""}`}
                    ref={viewportRef}
                  >
                    <canvas
                      ref={canvasRef}
                      aria-hidden="true"
                      className={styles.binaryCanvas}
                    />

                    <div className={pageClassName} data-stage={stage}>
                      <h1
                        id="hero-name"
                        className={`${styles.name} ${revealClassName(showName)}`}
                      >
                        MOAAZ ALI
                      </h1>

                      <div
                        ref={portraitRef}
                        className={`${styles.portraitWrap} ${revealClassName(
                          showPhoto
                        )}`}
                      >
                        <Image
                          src="/moaaz_portrait.jpg"
                          alt="Moaaz Ali"
                          width={160}
                          height={160}
                          sizes="(max-width: 900px) 112px, 136px"
                          priority
                          className={styles.portrait}
                        />
                      </div>

                      <p
                        ref={roleRef}
                        className={`${styles.role} ${revealClassName(showTitle)}`}
                      >
                        Software Engineer
                      </p>

                      <p
                        ref={taglineRef}
                        className={`${styles.tagline} ${revealClassName(
                          showTagline
                        )}`}
                      >
                        I build the whole product, from the engine to the surface.
                      </p>

                      {v3Interactive ? (
                        <div className={styles.v3Block}>
                          <div className={styles.v3Actions}>
                            <a
                              href="#projects"
                              onClick={handleProjectsClick}
                              className={styles.primaryBtn}
                            >
                              View projects ↓
                            </a>

                            <button
                              type="button"
                              onClick={handleCopyEmail}
                              className={styles.secondaryBtn}
                            >
                              {copied ? "Copied ✓" : "Copy email"}
                            </button>

                            <a
                              href={CONTACT_INFO.github}
                              target="_blank"
                              rel="noreferrer"
                              className={`${styles.githubLink} link-group`}
                            >
                              <span className="text-link">GitHub</span>
                              <span className="arrow" aria-hidden="true">
                                ↗
                              </span>
                            </a>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>

              {/* ================= BACK FACE (Ludova-inspired 3D Holographic Dark Mode Brand Showcase) ================= */}
              {isV4 ? (
                <div className={`${styles.flipFace} ${styles.flipBack}`}>
                  <div
                    className={styles.darkCardFrame}
                    style={
                      {
                        "--brand-beam": darkTheme.beamColor,
                      } as React.CSSProperties
                    }
                  >
                    <div
                      className={styles.darkCard}
                      style={{
                        background: darkTheme.darkBg,
                      }}
                    >
                      <div className={styles.darkBar}>
                        <div className={styles.darkBrandRow}>
                          <BrandLogo persona={persona} />
                          <div>
                            <div
                              className={styles.darkRole}
                              style={{ color: darkTheme.accent }}
                            >
                              {darkTheme.role}
                            </div>
                            <div className={styles.darkName}>MOAAZ ALI</div>
                          </div>
                        </div>

                        <span
                          className={styles.darkZoneTag}
                          style={{
                            color: darkTheme.accent,
                            backgroundColor: darkTheme.pillBg,
                            borderColor: darkTheme.darkBorder,
                          }}
                        >
                          {darkTheme.label}
                        </span>
                      </div>

                      <div className={styles.darkBody}>
                        <p className={styles.darkSummary}>{darkTheme.summary}</p>

                        <div className={styles.darkStackRow}>
                          {darkTheme.stack.map((tech) => (
                            <span
                              key={tech}
                              className={styles.darkPill}
                              style={{
                                borderColor: darkTheme.darkBorder,
                                backgroundColor: darkTheme.pillBg,
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className={styles.darkZoneFooter}>
                        {([0, 1, 2] as PersonaIndex[]).map((idx) => {
                          const item = DARK_PERSONAS[idx];
                          const active = persona === idx;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setPersona(idx);
                                setCardFlipped(true);
                              }}
                              className={styles.darkZoneBtn}
                              style={
                                active
                                  ? {
                                      color: item.accent,
                                      borderColor: item.accent,
                                      backgroundColor: item.pillBg,
                                    }
                                  : undefined
                              }
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {/* In v4: clean primary actions BELOW the card (no redundant track pills) */}
          {isV4 ? (
            <div className={styles.v4Below}>
              <div className={styles.v4ExternalActions}>
                <a
                  href="#projects"
                  onClick={handleProjectsClick}
                  className={styles.primaryBtn}
                  style={
                    cardFlipped
                      ? { backgroundColor: darkTheme.siteAccent }
                      : undefined
                  }
                >
                  View projects ↓
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={styles.secondaryBtn}
                >
                  {copied ? "Copied ✓" : "Copy email"}
                </button>

                <a
                  href={CONTACT_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`${styles.githubLink} link-group`}
                >
                  <span className="text-link">GitHub</span>
                  <span className="arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          ) : null}

          <div className={styles.controls}>
            <div className={styles.steps} role="group" aria-label="Hero versions">
              {STAGES.map((item, index) => {
                const id = index as Stage;
                const active = stage === id;

                return (
                  <button
                    key={item.label}
                    type="button"
                    className={`${styles.step} ${active ? styles.stepActive : ""}`}
                    aria-pressed={active}
                    aria-label={`Show ${item.label}`}
                    onClick={() => selectStage(id)}
                  >
                    <span className={styles.stepDot} aria-hidden="true" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
              {isV4 && cardFlipped ? (
                <button
                  type="button"
                  className={styles.action}
                  onClick={() => {
                    setCardFlipped(false);
                    onThemeChange?.("light");
                  }}
                  aria-label="Return to Light Mode overview"
                >
                  Light ↺
                </button>
              ) : null}

              {!reducedMotion && (
                <button
                  type="button"
                  className={styles.action}
                  onClick={complete ? replay : skipToFinal}
                  aria-label={
                    complete
                      ? "Replay the hero animation"
                      : "Skip to the final version"
                  }
                >
                  {complete ? "Replay" : "Skip"}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Code Panel unmounts completely in v4 after sliding down & out */}
        {!editorUnmounted ? (
          <aside
            className={`${styles.codePanel} ${
              editorExiting ? styles.codePanelExiting : ""
            }`}
            aria-label="Code for the current hero version"
          >
            <span
              aria-hidden="true"
              className={`${styles.editorPointer} ${
                cursorPhase === "gliding"
                  ? styles.editorPointerGliding
                  : cursorPhase === "clicking"
                    ? styles.editorPointerClicking
                    : ""
              }`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 3L11.2 20.5L14.2 13.8L20.8 10.8L4 3Z"
                  fill="#ffffff"
                  stroke="#0f172a"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <div className={styles.tabBar}>
              <div className={styles.tabsList}>
                {STAGE_FILES.map((item, index) => {
                  const active = index === codeStageIdx;

                  return (
                    <div
                      key={item.file}
                      className={`${styles.tab} ${active ? styles.tabActive : ""}`}
                      data-active={active ? "true" : "false"}
                    >
                      <span className={styles.tabName}>{item.file}</span>
                      <span className={styles.tabClose} aria-hidden="true">
                        ×
                      </span>
                    </div>
                  );
                })}
              </div>

              {stage === 2 ? (
                <button
                  type="button"
                  onClick={handleRunV3}
                  className={`${styles.runBtn} ${runPressed ? styles.runBtnPressed : ""}`}
                  aria-label="Run App.tsx animation"
                >
                  <span aria-hidden="true">▶</span> Run
                </button>
              ) : null}
            </div>

            <div className={styles.codeScroll} ref={codeRef}>
              <div className={styles.codeGrid}>
                <div className={styles.gutter} aria-hidden="true">
                  {tokenLines.map((_, index) => (
                    <span key={index}>{index + 1}</span>
                  ))}
                </div>

                <pre
                  className={styles.codeBody}
                  aria-label={`${STAGE_FILES[codeStageIdx].file} code`}
                  aria-live="off"
                >
                  <code>
                    {tokenLines.map((tokens, lineIndex) => (
                      <span className={styles.codeLine} key={lineIndex}>
                        {tokens.map((token, tokenIndex) => (
                          <span
                            key={tokenIndex}
                            className={TOKEN_CLASS[token.kind]}
                          >
                            {token.text}
                          </span>
                        ))}
                        {lineIndex === tokenLines.length - 1 && isTyping && (
                          <span className={styles.caret} aria-hidden="true" />
                        )}
                      </span>
                    ))}
                  </code>
                </pre>
              </div>
            </div>

            <div className={styles.progressTrack} aria-hidden="true">
              <div
                className={styles.progressBar}
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>

            <div className={styles.statusBar}>
              <span>{lang}</span>
              <span aria-hidden="true">
                Ln {cursorLine}, Col {cursorColumn}
              </span>
            </div>
          </aside>
        ) : null}
      </div>
    </section>
  );
}
