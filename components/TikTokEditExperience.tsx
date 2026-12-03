"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS, Project } from "@/content/projects";
import styles from "./TikTokEditExperience.module.css";

const AUDIO_SRC = "/audio/coming-for-you.mp3";
const TOTAL_DURATION = 18.22;
const DROP_TIME = 10.65;

interface FloatingPopup {
  id: number;
  x: number;
  y: number;
  text: string;
  sub: string;
  color: string;
  bornAt: number;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  life: number;
  size: number;
}

interface TikTokEditExperienceProps {
  autoStart?: boolean;
  onClose?: () => void;
}

// 2-bone 2D Inverse Kinematics solver for realistic knee/elbow stair-climbing motion
function solveIK2(
  hx: number,
  hy: number,
  tx: number,
  ty: number,
  l1: number,
  l2: number,
  bendDir: 1 | -1
): { jx: number; jy: number } {
  const dx = tx - hx;
  const dy = ty - hy;
  const dist = Math.max(1, Math.min(l1 + l2 - 0.5, Math.hypot(dx, dy)));
  const cosA = (l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist);
  const clamped = Math.max(-1, Math.min(1, cosA));
  const baseAngle = Math.atan2(dy, dx);
  const offset = Math.acos(clamped) * bendDir;
  return {
    jx: hx + Math.cos(baseAngle + offset) * l1,
    jy: hy + Math.sin(baseAngle + offset) * l1,
  };
}

export default function TikTokEditExperience({
  autoStart = false,
  onClose,
}: TikTokEditExperienceProps) {
  const allProjects = useMemo(() => PROJECTS, []);
  const totalSteps = allProjects.length;

  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [score, setScore] = useState(0);
  const [collectedCount, setCollectedCount] = useState(0);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [progress, setProgress] = useState(0);
  const [isDrop, setIsDrop] = useState(false);
  const [flashKey, setFlashKey] = useState(0);
  const [morphKey, setMorphKey] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const freqDataRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const rafRef = useRef<number | null>(null);

  const collectedSetRef = useRef<Set<number>>(new Set());
  const popupsRef = useRef<FloatingPopup[]>([]);
  const particlesRef = useRef<BurstParticle[]>([]);
  const dropFlashedRef = useRef<boolean>(false);
  const popupIdRef = useRef<number>(1);
  const bassRef = useRef<number>(0);

  const initAudioGraph = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || audioCtxRef.current) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      const src = ctx.createMediaElementSource(audio);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.72;
      src.connect(analyser);
      analyser.connect(ctx.destination);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      freqDataRef.current = new Uint8Array(analyser.frequencyBinCount);
    } catch {
      // Fallback if Web Audio unavailable
    }
  }, []);

  const startEdit = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    initAudioGraph();
    if (audioCtxRef.current?.state === "suspended") {
      await audioCtxRef.current.resume().catch(() => {});
    }
    audio.currentTime = 0;
    collectedSetRef.current.clear();
    popupsRef.current = [];
    particlesRef.current = [];
    dropFlashedRef.current = false;
    setScore(0);
    setCollectedCount(0);
    setActiveProject(null);
    setIsDrop(false);
    setEnded(false);
    setProgress(0);
    setMorphKey((k) => k + 1);
    setStarted(true);
    setPlaying(true);
    await audio.play().catch(() => {});
  }, [initAudioGraph]);

  // If launched directly from TopBar click, start immediately!
  useEffect(() => {
    if (autoStart) {
      startEdit();
    }
  }, [autoStart, startEdit]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!started || ended) {
      await startEdit();
      return;
    }
    if (audio.paused) {
      if (audioCtxRef.current?.state === "suspended") {
        await audioCtxRef.current.resume().catch(() => {});
      }
      await audio.play().catch(() => {});
      setPlaying(true);
    } else {
      audio.pause();
      setPlaying(false);
    }
  }, [started, ended, startEdit]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  }, []);

  // Main Canvas animation loop: Stairs + 2D IK Stickman + Project Collectibles + Points
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const audio = audioRef.current;
      const t = audio ? audio.currentTime : 0;
      const active = Boolean(audio && !audio.paused && !audio.ended);

      // Live bass energy from real MP3 audio
      let bass = bassRef.current * 0.9;
      if (active && analyserRef.current && freqDataRef.current) {
        analyserRef.current.getByteFrequencyData(freqDataRef.current);
        let sum = 0;
        for (let i = 0; i < 8; i++) sum += freqDataRef.current[i];
        bass = Math.min(1, sum / (8 * 255));
      }
      bassRef.current = bass;

      const dropActive = t >= DROP_TIME;
      if (dropActive && !dropFlashedRef.current) {
        dropFlashedRef.current = true;
        setIsDrop(true);
        setFlashKey((k) => k + 1);
      }
      if (active) {
        setProgress(Math.min(1, t / TOTAL_DURATION));
      }

      // Compute continuous step progress (0..totalSteps)
      // Slow steady climb during buildup (0 -> 4.2 steps in 0..10.65s), then TURBO climb after the beat drop (4.2 -> 10.2 steps in 10.65..17.6s)!
      let stepFloat = 0;
      if (t < DROP_TIME) {
        stepFloat = Math.max(0, (t - 0.6) / (DROP_TIME - 0.6)) * 4.2;
      } else {
        const dropFrac = Math.min(1, (t - DROP_TIME) / (17.5 - DROP_TIME));
        stepFloat = 4.2 + dropFrac * (totalSteps - 4.0);
      }

      // Realistic heroic human-proportioned stairs matched to 34+34=68px legs (no lanky limbs!)
      const stepW = 42;
      const stepH = 21;

      // Keep Stickman centered horizontally & comfortably positioned vertically
      const camX = stepFloat * stepW - w * 0.44;
      const camY = -stepFloat * stepH - h * 0.62;

      // Bass shake camera offset on drop
      const shakeX = dropActive ? Math.sin(t * 62) * bass * 10 : 0;
      const shakeY = dropActive ? Math.cos(t * 54) * bass * 7 : 0;

      ctx.save();
      ctx.translate(shakeX, shakeY);

      // Subtle atmospheric spotlight rays
      const grad = ctx.createRadialGradient(
        w * 0.5,
        h * 0.08,
        10,
        w * 0.5,
        h * 0.35,
        Math.max(w, h) * 0.65
      );
      grad.addColorStop(
        0,
        dropActive
          ? `rgba(167, 139, 250, ${(0.22 + bass * 0.25).toFixed(2)})`
          : "rgba(186, 230, 253, 0.16)"
      );
      grad.addColorStop(1, "rgba(3, 4, 10, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(-30, -30, w + 60, h + 60);

      // Draw Stairs (-3 .. totalSteps + 4)
      for (let i = -3; i <= totalSteps + 4; i++) {
        const sx = i * stepW - camX;
        const sy = -i * stepH - camY;
        if (sx + stepW < -100 || sx > w + 100) continue;

        const projIdx = i - 1;
        const project =
          projIdx >= 0 && projIdx < totalSteps ? allProjects[projIdx] : null;
        const isCollected = project ? collectedSetRef.current.has(projIdx) : false;
        const accent = project?.accentColor || "#38bdf8";

        // Stair body fill
        ctx.fillStyle = isCollected
          ? "rgba(56, 189, 248, 0.12)"
          : "rgba(15, 23, 42, 0.78)";
        ctx.fillRect(sx, sy, stepW + 2, h - sy + 120);

        // Glowing top tread edge
        ctx.strokeStyle = isCollected
          ? accent
          : dropActive
            ? "#a78bfa"
            : "rgba(186, 230, 253, 0.42)";
        ctx.lineWidth = isCollected ? 3 : 2;
        ctx.shadowColor = isCollected ? accent : "#38bdf8";
        ctx.shadowBlur = isCollected ? 16 : 6;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + stepW, sy);
        ctx.lineTo(sx + stepW, sy + stepH);
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Project Collectible Orb + Label sitting on the stair step
        if (project && !isCollected) {
          const orbX = sx + stepW * 0.55;
          const orbY = sy - 26 + Math.sin(t * 4.5 + i) * 5;

          // Collect check when Stickman reaches this step!
          if (active && stepFloat >= i - 0.18) {
            collectedSetRef.current.add(projIdx);
            const pts = dropActive ? 500 : 250;
            setScore((prev) => prev + pts);
            setCollectedCount(collectedSetRef.current.size);
            setActiveProject(project);
            if (dropActive) setFlashKey((k) => k + 1);

            popupsRef.current.push({
              id: popupIdRef.current++,
              x: orbX,
              y: orbY - 12,
              text: `+${pts} PTS`,
              sub: project.name,
              color: accent,
              bornAt: performance.now(),
            });

            // Spawn collectible burst particles
            for (let p = 0; p < 18; p++) {
              const ang = (p / 18) * Math.PI * 2 + Math.random() * 0.3;
              const spd = 2.2 + Math.random() * 4.5;
              particlesRef.current.push({
                x: orbX,
                y: orbY,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 1.5,
                color: p % 2 === 0 ? accent : "#ffffff",
                life: 1,
                size: 2.5 + Math.random() * 3,
              });
            }
          } else {
            // Draw glowing uncollected project diamond/orb
            ctx.save();
            ctx.shadowColor = accent;
            ctx.shadowBlur = 18 + bass * 16;
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.arc(orbX, orbY, 9 + bass * 3, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.restore();

            // Project pill label floating above orb
            ctx.font = '700 11px "JetBrains Mono", monospace';
            const label = project.name;
            const tw = ctx.measureText(label).width + 16;
            ctx.fillStyle = "rgba(5, 10, 24, 0.85)";
            ctx.strokeStyle = accent;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(orbX - tw / 2, orbY - 36, tw, 22, 6);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#f8fafc";
            ctx.textAlign = "center";
            ctx.fillText(label, orbX, orbY - 21);
          }
        }
      }

      // ================= Draw Dapper Suit & Glasses 2D IK Stickman (Exact Stair-Planted Feet!) =================
      // Plant-and-Step Kinematics: one foot stays 100% locked flat on stair `k`,
      // while the other foot lifts cleanly over the riser from `k - 1` and lands flat on `k + 1`!
      const k = Math.floor(stepFloat);
      const u = stepFloat - k; // 0..1 progress of current step
      const easeU = u * u * (3 - 2 * u); // smoothstep

      const worldToScreenX = (wx: number) => wx - camX;
      const worldToScreenY = (wy: number) => wy - camY;

      const treadX = (idx: number) => (idx + 0.45) * stepW;
      const treadY = (idx: number) => -idx * stepH;

      // Planted foot sits SOLIDLY on stair k (zero sliding!)
      const plantedWX = treadX(k);
      const plantedWY = treadY(k);

      // Swinging foot lifts from stair k-1, arcs UP & OVER stair k's riser, and lands flat on stair k+1
      const fromWX = treadX(k - 1);
      const fromWY = treadY(k - 1);
      const toWX = treadX(k + 1);
      const toWY = treadY(k + 1);

      const swingWX = fromWX + (toWX - fromWX) * easeU;
      // Linear climb + parabolic vertical clearance so foot NEVER clips through stair edge
      const swingWY =
        fromWY +
        (toWY - fromWY) * easeU -
        Math.sin(u * Math.PI) * (stepH * 0.92);

      const isEvenStep = k % 2 === 0;
      const leftFootX = worldToScreenX(isEvenStep ? swingWX : plantedWX);
      const leftFootY = worldToScreenY(isEvenStep ? swingWY : plantedWY);
      const rightFootX = worldToScreenX(isEvenStep ? plantedWX : swingWX);
      const rightFootY = worldToScreenY(isEvenStep ? plantedWY : swingWY);

      // Hip rises smoothly halfway between trailing & leading feet with subtle confident strut bounce
      const hipWX = (stepFloat + 0.2) * stepW;
      const hipWY = -(stepFloat - 0.1) * stepH - 54 - Math.sin(u * Math.PI) * 3;
      const hipX = worldToScreenX(hipWX);
      const hipY = worldToScreenY(hipWY);

      // Proud, confident, chest-out posture: straight/slightly leaned-back spine, chin tilted UP!
      const proudLean = dropActive ? -5 : -4; // leaned slightly BACK, chest puffed forward
      const shoulderX = hipX + proudLean;
      const shoulderY = hipY - 54; // realistic 54px torso for 68px legs
      const headX = shoulderX + 2;
      const headY = shoulderY - 19;

      // Realistic 2-bone IK knees (thigh=34, shin=34 -> 68px natural reach)
      const leftKnee = solveIK2(hipX, hipY, leftFootX, leftFootY, 34, 34, -1);
      const rightKnee = solveIK2(hipX, hipY, rightFootX, rightFootY, 34, 34, -1);

      // Confident swagger arms: back hand relaxed near jacket pocket, front arm cool measured swing
      const armSwing = Math.cos(stepFloat * Math.PI) * (dropActive ? 18 : 13);
      const leftHandX = shoulderX - armSwing + 3;
      const leftHandY = shoulderY + 34 - Math.abs(armSwing) * 0.18;
      const rightHandX = hipX + 4; // tucked confidently near suit trouser pocket
      const rightHandY = hipY - 2;
      const leftElbow = solveIK2(
        shoulderX,
        shoulderY + 4,
        leftHandX,
        leftHandY,
        24,
        22,
        1
      );
      const rightElbow = solveIK2(
        shoulderX - 2,
        shoulderY + 4,
        rightHandX,
        rightHandY,
        24,
        22,
        1
      );

      const tieColor = activeProject?.accentColor || "#38bdf8";

      const drawDapperClimber = (
        offsetX: number,
        ghostColor?: string
      ) => {
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        if (ghostColor) {
          ctx.strokeStyle = ghostColor;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(hipX + offsetX, hipY);
          ctx.lineTo(leftKnee.jx + offsetX, leftKnee.jy);
          ctx.lineTo(leftFootX + offsetX, leftFootY);
          ctx.moveTo(hipX + offsetX, hipY);
          ctx.lineTo(rightKnee.jx + offsetX, rightKnee.jy);
          ctx.lineTo(rightFootX + offsetX, rightFootY);
          ctx.moveTo(hipX + offsetX, hipY);
          ctx.lineTo(shoulderX + offsetX, shoulderY);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(headX + offsetX, headY, 12, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          return;
        }

        const suitDark = "#0f172a";
        const suitEdge = "#e2e8f0";

        // Realistic tailored trousers + dress shoe
        const drawLeg = (
          kx: number,
          ky: number,
          fx: number,
          fy: number,
          isFront: boolean
        ) => {
          ctx.strokeStyle = isFront ? suitEdge : "rgba(148, 163, 184, 0.7)";
          ctx.lineWidth = isFront ? 8 : 7;
          ctx.beginPath();
          ctx.moveTo(hipX, hipY);
          ctx.lineTo(kx, ky);
          ctx.lineTo(fx, fy - 2);
          ctx.stroke();

          ctx.strokeStyle = isFront ? "#1e293b" : "#0b1120";
          ctx.lineWidth = isFront ? 5 : 4.2;
          ctx.beginPath();
          ctx.moveTo(hipX, hipY);
          ctx.lineTo(kx, ky);
          ctx.lineTo(fx, fy - 2);
          ctx.stroke();

          // Sleek dress shoe flat on stair tread
          ctx.fillStyle = isFront ? "#f8fafc" : "#94a3b8";
          ctx.beginPath();
          ctx.roundRect(fx - 4, fy - 5, 15, 5, 2.5);
          ctx.fill();
        };

        // Tailored suit sleeve + crisp white cuff
        const drawArm = (
          ex: number,
          ey: number,
          hx: number,
          hy: number,
          isFront: boolean
        ) => {
          ctx.strokeStyle = isFront ? suitEdge : "rgba(148, 163, 184, 0.65)";
          ctx.lineWidth = isFront ? 6.5 : 5.5;
          ctx.beginPath();
          ctx.moveTo(shoulderX, shoulderY + 4);
          ctx.lineTo(ex, ey);
          ctx.lineTo(hx, hy);
          ctx.stroke();

          ctx.strokeStyle = isFront ? "#1e293b" : "#0b1120";
          ctx.lineWidth = 3.8;
          ctx.beginPath();
          ctx.moveTo(shoulderX, shoulderY + 4);
          ctx.lineTo(ex, ey);
          ctx.lineTo(hx, hy);
          ctx.stroke();

          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(hx, hy, 3, 0, Math.PI * 2);
          ctx.fill();
        };

        // 1. Back leg & confident pocket arm
        drawLeg(rightKnee.jx, rightKnee.jy, rightFootX, rightFootY, false);
        drawArm(rightElbow.jx, rightElbow.jy, rightHandX, rightHandY, false);

        // 2. Broad, proud chest-out tailored suit jacket
        ctx.save();
        ctx.shadowColor = tieColor;
        ctx.shadowBlur = 14 + bass * 18;
        ctx.fillStyle = suitDark;
        ctx.strokeStyle = suitEdge;
        ctx.lineWidth = 2;
        ctx.beginPath();
        // Broad shoulders & puffed chest silhouette
        ctx.moveTo(shoulderX - 11, shoulderY);
        ctx.lineTo(shoulderX + 14, shoulderY + 1);
        ctx.quadraticCurveTo(shoulderX + 18, shoulderY + 20, hipX + 10, hipY + 3);
        ctx.lineTo(hipX - 10, hipY + 3);
        ctx.quadraticCurveTo(shoulderX - 12, shoulderY + 24, shoulderX - 11, shoulderY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Crisp white dress shirt V-collar
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(shoulderX + 1, shoulderY);
        ctx.lineTo(shoulderX + 11, shoulderY + 2);
        ctx.lineTo(shoulderX + 7, shoulderY + 20);
        ctx.closePath();
        ctx.fill();

        // Glowing accent necktie on puffed chest
        ctx.strokeStyle = tieColor;
        ctx.lineWidth = 2.6;
        ctx.shadowColor = tieColor;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(shoulderX + 6, shoulderY + 3);
        ctx.lineTo(hipX + 7, hipY - 12);
        ctx.stroke();
        ctx.shadowBlur = 0;

        // 3. Front leg & front swagger arm
        drawLeg(leftKnee.jx, leftKnee.jy, leftFootX, leftFootY, true);
        drawArm(leftElbow.jx, leftElbow.jy, leftHandX, leftHandY, true);

        // 4. Clean Iconic Stickman Head (NO hair!) + Chin-Up Arrogant Gaze Glasses!
        ctx.save();
        ctx.translate(headX, headY);
        ctx.rotate(-0.24); // Chin tilted UP ~14° — proud, arrogant gaze!

        // Smooth clean head
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 14 + bass * 16;
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Sleek dark-framed glasses angled upward with the chin-up gaze
        ctx.strokeStyle = "#020617";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-5, -1);
        ctx.lineTo(4, -1);
        ctx.stroke();

        ctx.fillStyle = "rgba(15, 23, 42, 0.94)";
        ctx.strokeStyle = "#020617";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(3, -5, 10.5, 6.8, 2);
        ctx.fill();
        ctx.stroke();

        // Sharp confident glint across the glasses lens
        ctx.strokeStyle = tieColor;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(5, -3.5);
        ctx.lineTo(11.5, -3.5);
        ctx.stroke();

        ctx.restore();
        ctx.restore();
      };

      if (dropActive && bass > 0.35) {
        drawDapperClimber(-5 * bass, "rgba(244, 63, 94, 0.55)");
        drawDapperClimber(5 * bass, "rgba(56, 189, 248, 0.65)");
      }
      drawDapperClimber(0);

      // Update & draw collectible burst particles
      const aliveParticles: BurstParticle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.life -= 0.028;
        if (p.life > 0) {
          aliveParticles.push(p);
          ctx.globalAlpha = p.life;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      particlesRef.current = aliveParticles;
      ctx.globalAlpha = 1;

      // Draw floating "+PTS" popups
      const now = performance.now();
      const alivePopups: FloatingPopup[] = [];
      for (const pop of popupsRef.current) {
        const age = (now - pop.bornAt) / 1000;
        if (age < 1.15) {
          alivePopups.push(pop);
          const alpha = age < 0.2 ? age / 0.2 : Math.max(0, 1 - (age - 0.2) / 0.95);
          const py = pop.y - age * 52;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.textAlign = "center";
          ctx.font = '800 18px "JetBrains Mono", monospace';
          ctx.fillStyle = pop.color;
          ctx.shadowColor = pop.color;
          ctx.shadowBlur = 12;
          ctx.fillText(pop.text, pop.x, py);
          ctx.font = '600 11px "JetBrains Mono", monospace';
          ctx.fillStyle = "#ffffff";
          ctx.fillText(pop.sub, pop.x, py + 16);
          ctx.restore();
        }
      }
      popupsRef.current = alivePopups;

      ctx.restore();

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [allProjects, totalSteps]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) audio.pause();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <div className={styles.overlay} role="dialog" aria-label="TikTok Edit Mode">
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        preload="auto"
        onEnded={() => {
          setPlaying(false);
          setEnded(true);
          setProgress(1);
        }}
      />

      <div className={styles.stage}>
        {/* Background real project showcase flash during Beat Drop */}
        {activeProject ? (
          <div
            className={`${styles.bgProjectLayer} ${
              isDrop ? styles.bgProjectVisible : ""
            }`}
            aria-hidden="true"
          >
            <Image
              src={activeProject.primaryImage.src}
              alt={activeProject.name}
              fill
              unoptimized
              className={styles.bgProjectImg}
            />
            <div className={styles.bgVignette} />
          </div>
        ) : null}

        {/* Front Page Hero morphing/dissolving into the stairs on start */}
        {started ? (
          <div key={morphKey} className={styles.morphGhost} aria-hidden="true">
            <div className={styles.morphCard}>
              <span className={styles.morphRole}>Software Engineer</span>
              <span className={styles.morphName}>MOAAZ ALI</span>
              <span className={styles.morphSub}>
                I build the whole product, from the engine to the surface.
              </span>
            </div>
          </div>
        ) : null}

        {/* Interactive Canvas: Glowing Stairs + IK Stickman + Project Orbs + Points */}
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          onClick={togglePlay}
        />

        {/* White Beat-Drop Flash */}
        <div
          key={flashKey}
          className={`${styles.flash} ${flashKey > 0 ? styles.flashActive : ""}`}
          aria-hidden="true"
        />

        {/* Top HUD: Controls + Live Score & Combo */}
        <div className={styles.topBar}>
          <div className={styles.leftControls}>
            {onClose ? (
              <button
                type="button"
                onClick={onClose}
                className={styles.hudBtn}
              >
                ✕ Exit Edit
              </button>
            ) : (
              <Link href="/" className={styles.hudBtn}>
                ← Portfolio
              </Link>
            )}
            <button
              type="button"
              onClick={togglePlay}
              className={styles.hudBtn}
            >
              {playing ? "❚❚ Pause" : "▶ Play"}
            </button>
            <button
              type="button"
              onClick={startEdit}
              className={styles.hudBtn}
            >
              ↻ Replay
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className={styles.hudBtn}
            >
              {muted ? "🔇 Muted" : "🔊 Sound"}
            </button>
          </div>

          <div className={styles.scoreBox}>
            <div className={styles.scoreMetric}>
              <span className={styles.scoreLabel}>Projects</span>
              <span className={styles.scoreValue}>
                {collectedCount}/{totalSteps}
              </span>
            </div>
            <div className={styles.scoreMetric}>
              <span className={styles.scoreLabel}>Points</span>
              <span className={styles.scoreValue}>
                {score.toLocaleString("en-US")}
              </span>
            </div>
            {collectedCount > 1 ? (
              <span className={styles.comboPill}>x{collectedCount}</span>
            ) : null}
          </div>
        </div>

        {/* Bottom-Left Collected Project & Audio Ticker */}
        <div
          className={styles.collectedBanner}
          style={
            {
              "--proj-accent": activeProject?.accentColor || "#38bdf8",
            } as React.CSSProperties
          }
        >
          {activeProject ? (
            <>
              <span className={styles.bannerTag}>
                Collected · {activeProject.period}
              </span>
              <span className={styles.bannerTitle}>{activeProject.name}</span>
            </>
          ) : null}
          <span className={styles.bannerAudio}>
            ♪ Coming For You — Climbing All {totalSteps} Shipped Projects
          </span>
        </div>

        {/* Bottom Progress Bar */}
        <div className={styles.progressTrack} aria-hidden="true">
          <div
            className={styles.progressFill}
            style={{ transform: `scaleX(${progress.toFixed(4)})` }}
          />
        </div>

        {/* Direct-URL Start Overlay (if opened via /tiktok-edits directly without click gesture) */}
        {!started ? (
          <div className={styles.centerModal}>
            <h1 className={styles.modalTitle}>MOAAZ ALI</h1>
            <div className={styles.modalStats}>
              10 Projects · Neon Stairs · Coming For You Edit
            </div>
            <div className={styles.modalActions}>
              <button
                type="button"
                onClick={startEdit}
                className={styles.primaryBtn}
              >
                ▶ Start Edit (Sound ON)
              </button>
              <Link href="/" className={styles.secondaryBtn}>
                ← Back
              </Link>
            </div>
          </div>
        ) : null}

        {/* End Screen */}
        {ended ? (
          <div className={styles.centerModal}>
            <div className={styles.modalStats}>
              {collectedCount}/{totalSteps} Projects Collected ·{" "}
              {score.toLocaleString("en-US")} PTS
            </div>
            <h1 className={styles.modalTitle}>MOAAZ ALI</h1>
            <div className={styles.modalActions}>
              <button
                type="button"
                onClick={startEdit}
                className={styles.primaryBtn}
              >
                ↻ Replay Edit
              </button>
              {onClose ? (
                <button
                  type="button"
                  onClick={onClose}
                  className={styles.secondaryBtn}
                >
                  Back to Portfolio
                </button>
              ) : (
                <Link href="/" className={styles.secondaryBtn}>
                  Full Portfolio →
                </Link>
              )}
              <Link href="/cv" className={styles.secondaryBtn}>
                Download CV ↗
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
