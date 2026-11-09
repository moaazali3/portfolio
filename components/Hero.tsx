"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import styles from "./Hero.module.css";

type Stage = 0 | 1 | 2;

const STAGES = [
  {
    label: "v1",
    code: `<main>
  <img
    src="/moaaz_portrait.jpg"
    alt="Moaaz Ali"
    width="120"
    height="120"
  />
  <p>Software Engineer</p>
  <h1>MOAAZ ALI</h1>
  <p>I build the whole product, from the engine to the surface.</p>
  <a href="#projects">View projects ↓</a>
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
.hero .tagline { color: #475569; line-height: 1.6; }
.hero .cta {
  padding: 12px 22px; background: #0f172a;
  color: #ffffff; border-radius: 6px;
  text-decoration: none;
}`,
  },
  {
    label: "v3",
    code: `export function Hero() {
  return (
    <section className="hero">
      <img
        className="hero__portrait"
        src="/moaaz_portrait.jpg"
        alt="Moaaz Ali"
      />
      <p className="hero__role">Software Engineer</p>
      <h1 className="hero__name">MOAAZ ALI</h1>
      <p className="hero__tagline">
        I build the whole product, from the engine to the surface.
      </p>
      <a className="hero__cta" href="#projects">
        View projects ↓
      </a>
    </section>
  );
}`,
  },
] as const;

// Nominal total: 1.10s + 0.25s + 1.70s + 0.30s + 1.80s + 0.30s = 5.45s
const TIMING = [
  { type: 1100, hold: 250 },
  { type: 1700, hold: 300 },
  { type: 1800, hold: 300 },
] as const;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface HeroProps {
  onExploreProjects?: () => void;
}

export default function Hero({ onExploreProjects }: HeroProps) {
  const [stage, setStage] = useState<Stage>(0);
  const [progress, setProgress] = useState(0);
  const [typedCode, setTypedCode] = useState("");
  const [auto, setAuto] = useState(true);
  const [complete, setComplete] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const codeRef = useRef<HTMLPreElement | null>(null);

  // Reduced motion: land on the final version before the first client paint.
  useIsomorphicLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyPreference = () => {
      setReducedMotion(media.matches);

      if (media.matches) {
        setAuto(false);
        setComplete(true);
        setStage(2);
        setProgress(1);
        setTypedCode(STAGES[2].code);
      }
    };

    applyPreference();
    media.addEventListener("change", applyPreference);

    return () => media.removeEventListener("change", applyPreference);
  }, []);

  // Type the current version, then advance on its own until v3.
  useEffect(() => {
    if (!auto || reducedMotion) return;

    const fullCode = STAGES[stage].code;
    const timing = TIMING[stage];

    let frame = 0;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;
    const startedAt = performance.now();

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

      holdTimer = setTimeout(() => {
        if (cancelled) return;

        if (stage < 2) {
          setProgress(0);
          setTypedCode("");
          setStage((current) => (current + 1) as Stage);
        } else {
          setComplete(true);
        }
      }, timing.hold);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      if (holdTimer) clearTimeout(holdTimer);
    };
  }, [auto, reducedMotion, stage]);

  // Keep the newest code in view while it is being written.
  useEffect(() => {
    const panel = codeRef.current;
    if (panel) panel.scrollTop = panel.scrollHeight;
  }, [typedCode]);

  const selectStage = (next: Stage) => {
    setAuto(false);
    setStage(next);
    setProgress(1);
    setTypedCode(STAGES[next].code);
    setComplete(next === 2);
  };

  const skipToFinal = () => {
    setAuto(false);
    setStage(2);
    setProgress(1);
    setTypedCode(STAGES[2].code);
    setComplete(true);
  };

  const replay = () => {
    if (reducedMotion) return;

    setAuto(true);
    setComplete(false);
    setStage(0);
    setProgress(0);
    setTypedCode("");
  };

  const handleProjectsClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onExploreProjects) return;
    event.preventDefault();
    onExploreProjects();
  };

  const isV2 = stage >= 1;
  const v2Type = stage === 2 || (stage === 1 && progress >= 0.14);
  const v2Layout = stage === 2 || (stage === 1 && progress >= 0.42);
  const v2Cta = stage === 2 || (stage === 1 && progress >= 0.7);

  const v3Photo = stage === 2 && progress >= 0.18;
  const v3Type = stage === 2 && progress >= 0.4;
  const v3Cta = stage === 2 && progress >= 0.66;
  const v3Done = stage === 2 && progress >= 0.9;

  const pageClassName = [
    styles.page,
    isV2 && styles.v2,
    v2Type && styles.v2Type,
    v2Layout && styles.v2Layout,
    v2Cta && styles.v2Cta,
    stage === 2 && styles.v3,
    v3Photo && styles.v3Photo,
    v3Type && styles.v3Type,
    v3Cta && styles.v3Cta,
    v3Done && styles.v3Done,
  ]
    .filter(Boolean)
    .join(" ");

  const isTyping = auto && !reducedMotion && progress < 1;

  return (
    <section
      id="hero"
      aria-labelledby="hero-name"
      className={styles.hero}
    >
      <div className={styles.shell}>
        <div className={styles.stageColumn}>
          <div className={styles.browser}>
            <div className={styles.browserBar} aria-hidden="true">
              <span className={styles.browserDot} />
              <span className={styles.browserDot} />
              <span className={styles.browserDotAccent} />
            </div>

            <div className={styles.viewport}>
              <div className={pageClassName} data-stage={stage}>
                <div className={styles.portraitWrap}>
                  <Image
                    src="/moaaz_portrait.jpg"
                    alt="Moaaz Ali"
                    width={160}
                    height={160}
                    sizes="(max-width: 900px) 112px, 132px"
                    priority
                    className={styles.portrait}
                  />
                </div>

                <div className={styles.identity}>
                  <p className={styles.role}>Software Engineer</p>
                  <h1 id="hero-name" className={styles.name}>
                    MOAAZ ALI
                  </h1>
                  <p className={styles.tagline}>
                    I build the whole product, from the engine to the surface.
                  </p>
                </div>

                <a
                  href="#projects"
                  className={styles.cta}
                  onClick={handleProjectsClick}
                >
                  View projects <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>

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

        <aside
          className={styles.codePanel}
          aria-label="Code for the current hero version"
        >
          <div className={styles.codeHeader}>
            <div className={styles.codeDots} aria-hidden="true">
              <span className={styles.codeDot} />
              <span className={styles.codeDot} />
              <span className={styles.codeDot} />
            </div>
            <span className={styles.codeStage}>{STAGES[stage].label}</span>
          </div>

          <pre
            ref={codeRef}
            className={styles.codeBody}
            aria-label={`${STAGES[stage].label} code`}
            aria-live="off"
          >
            <code>
              {typedCode}
              {isTyping && (
                <span className={styles.caret} aria-hidden="true" />
              )}
            </code>
          </pre>

          <div className={styles.progressTrack} aria-hidden="true">
            <div
              className={styles.progressBar}
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </aside>
      </div>
    </section>
  );
}
