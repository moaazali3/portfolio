/**
 * Precision audio manager for UI interactions and spatial navigation.
 * Uses real harvested high-fidelity sound effects with lazy buffer caching
 * and persistent mute preference.
 */

const AUDIO_FILES: Record<string, string> = {
  click: "/assets/harvest/audio/mouse_click.mp3",
  hover: "/assets/harvest/audio/mouse_click_subtle.mp3",
  whoosh: "/assets/harvest/audio/whoosh_fast.mp3",
  swoosh: "/assets/harvest/audio/swoosh.mp3",
  pop: "/assets/harvest/audio/pop.mp3",
  snap: "/assets/harvest/audio/snap_chime.mp3",
  bell: "/assets/harvest/audio/bell_ding.mp3",
  transient: "/assets/harvest/audio/micro_transient.mp3",
  dragStart: "/assets/harvest/audio/ui_drag_start.mp3",
  dragRelease: "/assets/harvest/audio/ui_drag_release.mp3",
};

let audioCtx: AudioContext | null = null;
const bufferCache: Map<string, AudioBuffer> = new Map();
const pendingLoads: Map<string, Promise<AudioBuffer | null>> = new Map();

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem("portfolio_sound_enabled") === "true";
  } catch {
    return false;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("portfolio_sound_enabled", enabled ? "true" : "false");
    if (enabled) {
      getAudioContext();
    }
  } catch {}
}

async function loadBuffer(ctx: AudioContext, url: string): Promise<AudioBuffer | null> {
  if (bufferCache.has(url)) {
    return bufferCache.get(url)!;
  }
  if (pendingLoads.has(url)) {
    return pendingLoads.get(url)!;
  }

  const loadPromise = (async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      const arrayBuffer = await res.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arrayBuffer);
      bufferCache.set(url, decoded);
      return decoded;
    } catch {
      return null;
    } finally {
      pendingLoads.delete(url);
    }
  })();

  pendingLoads.set(url, loadPromise);
  return loadPromise;
}

/**
 * Core sound playback function.
 */
async function playSound(key: keyof typeof AUDIO_FILES, volume = 0.4): Promise<void> {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const url = AUDIO_FILES[key];
  if (!url) return;

  try {
    const buffer = await loadBuffer(ctx, url);
    if (!buffer) return;

    const source = ctx.createBufferSource();
    const gain = ctx.createGain();

    source.buffer = buffer;
    gain.gain.setValueAtTime(volume, ctx.currentTime);

    source.connect(gain);
    gain.connect(ctx.destination);

    source.start(0);
  } catch {
    // Gracefully ignore audio failure on restricted devices
  }
}

// ==========================================
// PUBLIC API HELPERS
// ==========================================

/**
 * Tactile button click sound.
 */
export function playClickSound(volume = 0.45): void {
  playSound("click", volume);
}

/**
 * Subtle tick for hover states and toggles.
 */
export function playHoverTickSound(volume = 0.22): void {
  playSound("hover", volume);
}

/**
 * Fast whoosh for camera transitions and slide animations.
 */
export function playWhooshSound(volume = 0.35): void {
  playSound("whoosh", volume);
}

/**
 * Swift swoosh for project-to-project navigation.
 */
export function playSwooshSound(volume = 0.35): void {
  playSound("swoosh", volume);
}

export function playTokenNavSound(volume = 0.35): void {
  playSound("swoosh", volume);
}

/**
 * Pop sound for card reveals and hover badges.
 */
export function playPopSound(volume = 0.35): void {
  playSound("pop", volume);
}

/**
 * Focus mode pose lock-in snap chime.
 */
export function playFocusSnapSound(volume = 0.45): void {
  playSound("snap", volume);
}

/**
 * Legacy alias for token selection across existing scenes.
 */
export function playTokenSelectSound(volume = 0.45): void {
  playSound("snap", volume);
}

/**
 * Chime for contact sent or copy-to-clipboard success.
 */
export function playBellDingSound(volume = 0.4): void {
  playSound("bell", volume);
}

/**
 * Micro-transient click for setting toggles.
 */
export function playMicroTransientSound(volume = 0.3): void {
  playSound("transient", volume);
}

/**
 * Tactile drag start for 3D inspection.
 */
export function playDragStartSound(volume = 0.35): void {
  playSound("dragStart", volume);
}

/**
 * Tactile drag release for 3D inspection.
 */
export function playDragReleaseSound(volume = 0.35): void {
  playSound("dragRelease", volume);
}
