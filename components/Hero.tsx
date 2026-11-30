"use client";

import React, {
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

type Stage = 0 | 1 | 2;
type TrackKey = "systems" | "flutter" | "data";

const TRACKS: Record<
  TrackKey,
  { label: string; summary: string }
> = {
  systems: {
    label: ".NET & Systems",
    summary: "7 projects · ASP.NET Core, Clean Architecture, SQL Server, SignalR",
  },
  flutter: {
    label: "Flutter",
    summary: "3 apps · BLoC, Drift SQLite, Offline-First, JWT Auto-Refresh",
  },
  data: {
    label: "Data Analysis",
    summary: "4 projects · Python, SQL, Power BI, Tableau, Statistical Testing",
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
    code: `export function Hero() {
  const [track, setTrack] = useState("systems");
  const [copied, setCopied] = useState(false);

  return (
    <section className="hero">
      <Identity name="MOAAZ ALI" role="Software Engineer" />
      <TrackTabs value={track} onChange={setTrack} />
      <Actions
        onCopy={handleCopy}
        copied={copied}
      />
    </section>
  );
}`,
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

// Nominal total: 1.80s + 0.25s + 1.40s + 0.25s + 1.50s + 0.30s = 5.50s
const TIMING = [
  { type: 1800, hold: 250 },
  { type: 1400, hold: 250 },
  { type: 1500, hold: 300 },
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
  const [motionReady, setMotionReady] = useState(false);

  // Real React interactive state in v3
  const [activeTrack, setActiveTrack] = useState<TrackKey>("systems");
  const [copied, setCopied] = useState(false);

  const codeRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

      setMotionReady(true);
    };

    applyPreference();
    media.addEventListener("change", applyPreference);

    return () => media.removeEventListener("change", applyPreference);
  }, []);

  useEffect(() => {
    if (!motionReady || !auto || reducedMotion) return;

    const fullCode = STAGES[stage].code;
    const timing = TIMING[stage];

    let frame = 0;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;
    const startedAt = performance.now();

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
  }, [auto, motionReady, reducedMotion, stage]);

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
    };
  }, []);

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

  const isV2 = stage >= 1;
  const v2Type = stage === 2 || (stage === 1 && progress >= 0.14);
  const v2Layout = stage === 2 || (stage === 1 && progress >= 0.42);

  const v3Photo = stage === 2 && progress >= 0.18;
  const v3Type = stage === 2 && progress >= 0.35;
  const v3Interactive = stage === 2 && progress >= 0.55;
  const v3Done = stage === 2 && progress >= 0.9;

  const pageClassName = [
    styles.page,
    isV2 && styles.v2,
    v2Type && styles.v2Type,
    v2Layout && styles.v2Layout,
    stage === 2 && styles.v3,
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

  const isTyping = auto && !reducedMotion && progress < 1;

  const lang = STAGE_FILES[stage].lang;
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
      <div className={styles.shell}>
        <div className={styles.stageColumn}>
          <div className={styles.browser}>
            <div className={styles.browserBar}>
              <div className={styles.browserDots} aria-hidden="true">
                <span className={styles.browserDot} />
                <span className={styles.browserDot} />
                <span className={styles.browserDotAccent} />
              </div>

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
            </div>

            <div className={styles.viewport}>
              <div className={pageClassName} data-stage={stage}>
                <h1
                  id="hero-name"
                  className={`${styles.name} ${revealClassName(showName)}`}
                >
                  MOAAZ ALI
                </h1>

                <div
                  className={`${styles.portraitWrap} ${revealClassName(
                    showPhoto
                  )}`}
                >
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

                <p className={`${styles.role} ${revealClassName(showTitle)}`}>
                  Software Engineer
                </p>

                <p
                  className={`${styles.tagline} ${revealClassName(
                    showTagline
                  )}`}
                >
                  I build the whole product, from the engine to the surface.
                </p>

                {/* v3 Interactive React layer: Track Switcher + Direct Actions */}
                {v3Interactive ? (
                  <div className={styles.v3Block}>
                    <div
                      className={styles.trackTabs}
                      role="tablist"
                      aria-label="Engineering tracks"
                    >
                      {(Object.keys(TRACKS) as TrackKey[]).map((key) => {
                        const selected = activeTrack === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setActiveTrack(key)}
                            className={`${styles.trackTab} ${
                              selected ? styles.trackTabActive : ""
                            }`}
                          >
                            {TRACKS[key].label}
                          </button>
                        );
                      })}
                    </div>

                    <p className={styles.trackSummary} aria-live="polite">
                      {TRACKS[activeTrack].summary}
                    </p>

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
          <div className={styles.tabBar}>
            {STAGE_FILES.map((item, index) => {
              const active = index === stage;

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

          <div className={styles.codeScroll} ref={codeRef}>
            <div className={styles.codeGrid}>
              <div className={styles.gutter} aria-hidden="true">
                {tokenLines.map((_, index) => (
                  <span key={index}>{index + 1}</span>
                ))}
              </div>

              <pre
                className={styles.codeBody}
                aria-label={`${STAGE_FILES[stage].file} code`}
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
      </div>
    </section>
  );
}
