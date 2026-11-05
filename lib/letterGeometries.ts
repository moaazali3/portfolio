import * as THREE from "three";

/**
 * Creates 3D extruded shapes for the letters in "MOAAZ ALI".
 * The letter "O" is forged as the exact 8-tooth industrial gear!
 */

const extrudeSettings: THREE.ExtrudeGeometryOptions = {
  depth: 0.12,
  bevelEnabled: true,
  bevelSegments: 2,
  steps: 1,
  bevelSize: 0.02,
  bevelThickness: 0.02,
};

// 1. LETTER 'M'
export function createMShape(): THREE.Shape {
  const shape = new THREE.Shape();
  // Width ~ 0.65, Height ~ 0.75, centered at (0, 0)
  const w = 0.32;
  const h = 0.375;
  const stem = 0.12;

  shape.moveTo(-w, -h);
  shape.lineTo(-w, h);
  shape.lineTo(-w + stem, h);
  shape.lineTo(0, -0.05);
  shape.lineTo(w - stem, h);
  shape.lineTo(w, h);
  shape.lineTo(w, -h);
  shape.lineTo(w - stem, -h);
  shape.lineTo(w - stem, 0.25);
  shape.lineTo(0, -0.22);
  shape.lineTo(-w + stem, 0.25);
  shape.lineTo(-w + stem, -h);
  shape.closePath();

  return shape;
}

// 2. LETTER 'O' — THE GEAR (8-Tooth Precision Involute Silhouette)
export function createGearOShape(): THREE.Shape {
  const shape = new THREE.Shape();
  const Ro = 0.38; // Outer tooth tip radius
  const Rr = 0.28; // Root rim radius
  const Ri = 0.15; // Center bore hole radius

  // 8 Teeth around 360 deg
  for (let i = 0; i < 8; i++) {
    const base = (i * 45 * Math.PI) / 180;
    const a1 = base - (10 * Math.PI) / 180;
    const a2 = base - (6 * Math.PI) / 180;
    const a3 = base + (6 * Math.PI) / 180;
    const a4 = base + (10 * Math.PI) / 180;

    const p1 = [Rr * Math.cos(a1), Rr * Math.sin(a1)];
    const p2 = [Ro * Math.cos(a2), Ro * Math.sin(a2)];
    const p3 = [Ro * Math.cos(a3), Ro * Math.sin(a3)];
    const p4 = [Rr * Math.cos(a4), Rr * Math.sin(a4)];

    if (i === 0) {
      shape.moveTo(p1[0], p1[1]);
    } else {
      shape.lineTo(p1[0], p1[1]);
    }
    shape.lineTo(p2[0], p2[1]);
    shape.lineTo(p3[0], p3[1]);
    shape.lineTo(p4[0], p4[1]);
  }
  shape.closePath();

  // Center axle bore hole
  const hole = new THREE.Path();
  hole.absarc(0, 0, Ri, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  return shape;
}

// 3. LETTER 'A'
export function createAShape(): THREE.Shape {
  const shape = new THREE.Shape();
  const w = 0.28;
  const h = 0.375;
  const stem = 0.11;

  shape.moveTo(-w, -h);
  shape.lineTo(-stem * 0.5, h);
  shape.lineTo(stem * 0.5, h);
  shape.lineTo(w, -h);
  shape.lineTo(w - stem, -h);
  shape.lineTo(w - stem * 1.5, -0.05);
  shape.lineTo(-w + stem * 1.5, -0.05);
  shape.lineTo(-w + stem, -h);
  shape.closePath();

  // Inner triangular window
  const hole = new THREE.Path();
  hole.moveTo(0, h - 0.22);
  hole.lineTo(-0.09, 0.08);
  hole.lineTo(0.09, 0.08);
  hole.closePath();
  shape.holes.push(hole);

  return shape;
}

// 4. LETTER 'Z'
export function createZShape(): THREE.Shape {
  const shape = new THREE.Shape();
  const w = 0.26;
  const h = 0.375;
  const th = 0.12;

  shape.moveTo(-w, h);
  shape.lineTo(w, h);
  shape.lineTo(w, h - th);
  shape.lineTo(-w + th * 1.3, -h + th);
  shape.lineTo(w, -h + th);
  shape.lineTo(w, -h);
  shape.lineTo(-w, -h);
  shape.lineTo(-w, -h + th);
  shape.lineTo(w - th * 1.3, h - th);
  shape.lineTo(-w, h - th);
  shape.closePath();

  return shape;
}

// 5. LETTER 'L'
export function createLShape(): THREE.Shape {
  const shape = new THREE.Shape();
  const w = 0.24;
  const h = 0.375;
  const stem = 0.12;

  shape.moveTo(-w, -h);
  shape.lineTo(w, -h);
  shape.lineTo(w, -h + stem);
  shape.lineTo(-w + stem, -h + stem);
  shape.lineTo(-w + stem, h);
  shape.lineTo(-w, h);
  shape.closePath();

  return shape;
}

// 6. LETTER 'I'
export function createIShape(): THREE.Shape {
  const shape = new THREE.Shape();
  const w = 0.08;
  const h = 0.375;

  shape.moveTo(-w, -h);
  shape.lineTo(w, -h);
  shape.lineTo(w, h);
  shape.lineTo(-w, h);
  shape.closePath();

  return shape;
}

// Pre-create and export memoized ExtrudeGeometries for high performance
export function createNameGeometries(): {
  mGeom: THREE.ExtrudeGeometry;
  gearOGeom: THREE.ExtrudeGeometry;
  aGeom: THREE.ExtrudeGeometry;
  zGeom: THREE.ExtrudeGeometry;
  lGeom: THREE.ExtrudeGeometry;
  iGeom: THREE.ExtrudeGeometry;
} {
  return {
    mGeom: new THREE.ExtrudeGeometry(createMShape(), extrudeSettings),
    gearOGeom: new THREE.ExtrudeGeometry(createGearOShape(), {
      ...extrudeSettings,
      depth: 0.14,
    }),
    aGeom: new THREE.ExtrudeGeometry(createAShape(), extrudeSettings),
    zGeom: new THREE.ExtrudeGeometry(createZShape(), extrudeSettings),
    lGeom: new THREE.ExtrudeGeometry(createLShape(), extrudeSettings),
    iGeom: new THREE.ExtrudeGeometry(createIShape(), extrudeSettings),
  };
}

