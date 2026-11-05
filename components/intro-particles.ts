// Particle definition for the intro name assembly
export interface IntroParticle {
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  x: number;
  y: number;
  baseColor: string; // Ember (#FF6A1F) or lighter core (#FFD9B0)
  size: number;
  stagger: number; // Small time offset for natural arrival
}

/**
 * Samples target coordinates from the text rendered on an offscreen canvas.
 */
export function sampleTextTargets(
  text: string,
  fontString: string,
  centerX: number,
  centerY: number,
  width: number,
  height: number,
  targetCount: number
): { targetX: number; targetY: number }[] {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];

  // Configure text rendering
  ctx.font = fontString;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText(text, centerX, centerY);

  // Measure text bounds to avoid scanning the entire screen
  const metrics = ctx.measureText(text);
  const textHalfWidth = Math.ceil(metrics.width / 2) + 20;
  const textHalfHeight = Math.ceil(
    (metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent || 100) / 2
  ) + 20;

  const startX = Math.max(0, Math.floor(centerX - textHalfWidth));
  const endX = Math.min(width, Math.ceil(centerX + textHalfWidth));
  const startY = Math.max(0, Math.floor(centerY - textHalfHeight));
  const endY = Math.min(height, Math.ceil(centerY + textHalfHeight));

  const scanWidth = endX - startX;
  const scanHeight = endY - startY;
  if (scanWidth <= 0 || scanHeight <= 0) return [];

  const imgData = ctx.getImageData(startX, startY, scanWidth, scanHeight);
  const data = imgData.data;

  // Collect filled pixel coordinates
  const points: { targetX: number; targetY: number }[] = [];
  for (let y = 0; y < scanHeight; y += 2) {
    for (let x = 0; x < scanWidth; x += 2) {
      const alpha = data[(y * scanWidth + x) * 4 + 3];
      if (alpha > 128) {
        points.push({ targetX: startX + x, targetY: startY + y });
      }
    }
  }

  // Randomly sample targetCount points
  if (points.length <= targetCount) {
    return points;
  }

  // Reservoir / random sampling
  const sampled: { targetX: number; targetY: number }[] = [];
  const step = points.length / targetCount;
  for (let i = 0; i < targetCount; i++) {
    const idx = Math.min(
      Math.floor(i * step + Math.random() * step),
      points.length - 1
    );
    sampled.push(points[idx]);
  }

  return sampled;
}

/**
 * Initializes particles with random offscreen edge positions.
 */
export function createParticles(
  targets: { targetX: number; targetY: number }[],
  width: number,
  height: number
): IntroParticle[] {
  return targets.map((t) => {
    // Pick random edge: 0=top, 1=bottom, 2=left, 3=right
    const edge = Math.floor(Math.random() * 4);
    let startX = 0;
    let startY = 0;

    switch (edge) {
      case 0: // top
        startX = Math.random() * width;
        startY = -20 - Math.random() * 100;
        break;
      case 1: // bottom
        startX = Math.random() * width;
        startY = height + 20 + Math.random() * 100;
        break;
      case 2: // left
        startX = -20 - Math.random() * 100;
        startY = Math.random() * height;
        break;
      case 3: // right
        startX = width + 20 + Math.random() * 100;
        startY = Math.random() * height;
        break;
    }

    // Mostly ember (#FF6A1F), with a few lighter white-hot sparks (#FFD9B0)
    const isLighter = Math.random() < 0.2;
    const baseColor = isLighter ? "#FFD9B0" : "#FF6A1F";

    return {
      startX,
      startY,
      targetX: t.targetX,
      targetY: t.targetY,
      x: startX,
      y: startY,
      baseColor,
      size: 1.2 + Math.random() * 1.4,
      stagger: Math.random() * 0.15, // Stagger up to 0.15s
    };
  });
}

