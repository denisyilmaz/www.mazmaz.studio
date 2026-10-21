/**
 * Relations of the line system: three ways to join two anchors that each have a direction.
 * Pure functions: the same anchors give the same path on the server, in the browser and in print.
 * Every method returns SVG path data, the one curve format every medium accepts (browser, PDF, Figma, Rive).
 */

export interface Anchor {
  x: number;
  y: number;
  /** Direction the line travels at this anchor, in degrees; 0 is right, 90 is down (SVG y points down). */
  dir: number;
}

export type Method = 'bezier' | 'hobby' | 'euler';

export interface Relation {
  /** SVG path data. */
  d: string;
  /** Signed curvature sampled evenly along the length, in 1/px. */
  curvature: number[];
}

const SAMPLES = 64;
const rad = (deg: number) => (deg * Math.PI) / 180;
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const f2 = (n: number) => +n.toFixed(2);

/** Cubic Bézier from its four points, with curvature sampled by arc length. */
function cubic(p0: number[], c1: number[], c2: number[], p1: number[]): Relation {
  const at = (t: number, i: number) => {
    const u = 1 - t;
    return u * u * u * p0[i] + 3 * u * u * t * c1[i] + 3 * u * t * t * c2[i] + t * t * t * p1[i];
  };
  const d1 = (t: number, i: number) => {
    const u = 1 - t;
    return 3 * u * u * (c1[i] - p0[i]) + 6 * u * t * (c2[i] - c1[i]) + 3 * t * t * (p1[i] - c2[i]);
  };
  const d2 = (t: number, i: number) => 6 * (1 - t) * (c2[i] - 2 * c1[i] + p0[i]) + 6 * t * (p1[i] - 2 * c2[i] + c1[i]);
  const kappa = (t: number) => {
    const [dx, dy, ddx, ddy] = [d1(t, 0), d1(t, 1), d2(t, 0), d2(t, 1)];
    return (dx * ddy - dy * ddx) / Math.pow(dx * dx + dy * dy, 1.5);
  };
  // Resample by arc length, so the curvature strips of all three methods share one horizontal scale.
  const fine = 512;
  const len = [0];
  for (let i = 1; i <= fine; i++) {
    const [a, b] = [(i - 1) / fine, i / fine];
    len.push(len[i - 1] + Math.hypot(at(b, 0) - at(a, 0), at(b, 1) - at(a, 1)));
  }
  const total = len[fine];
  const curvature: number[] = [];
  for (let s = 0, j = 0; s <= SAMPLES; s++) {
    const target = (total * s) / SAMPLES;
    while (j < fine && len[j + 1] < target) j++;
    curvature.push(kappa(j / fine));
  }
  const d = `M${f2(p0[0])} ${f2(p0[1])}C${f2(c1[0])} ${f2(c1[1])} ${f2(c2[0])} ${f2(c2[1])} ${f2(p1[0])} ${f2(p1[1])}`;
  return { d, curvature };
}

/** The research spec: handles along each direction, half the distance between the anchors long. */
function bezier(a: Anchor, b: Anchor): Relation {
  const h = Math.hypot(b.x - a.x, b.y - a.y) / 2;
  return cubic(
    [a.x, a.y],
    [a.x + h * Math.cos(rad(a.dir)), a.y + h * Math.sin(rad(a.dir))],
    [b.x - h * Math.cos(rad(b.dir)), b.y - h * Math.sin(rad(b.dir))],
    [b.x, b.y],
  );
}

/**
 * John Hobby's curves (MetaFont, 1986): handle lengths chosen from both end angles, so the cubic
 * approximates the curve of least curvature variation. Tension 1.
 */
function hobby(a: Anchor, b: Anchor): Relation {
  const chord = Math.atan2(b.y - a.y, b.x - a.x);
  const dist = Math.hypot(b.x - a.x, b.y - a.y);
  const theta = wrap(rad(a.dir) - chord);
  const phi = wrap(chord - rad(b.dir));
  const velocity = (t: number, p: number) =>
    (2 + Math.SQRT2 * (Math.sin(t) - Math.sin(p) / 16) * (Math.sin(p) - Math.sin(t) / 16) * (Math.cos(t) - Math.cos(p))) /
    (1 + ((Math.sqrt(5) - 1) / 2) * Math.cos(t) + ((3 - Math.sqrt(5)) / 2) * Math.cos(p));
  const ha = (velocity(theta, phi) / 3) * dist;
  const hb = (velocity(phi, theta) / 3) * dist;
  return cubic(
    [a.x, a.y],
    [a.x + ha * Math.cos(rad(a.dir)), a.y + ha * Math.sin(rad(a.dir))],
    [b.x - hb * Math.cos(rad(b.dir)), b.y - hb * Math.sin(rad(b.dir))],
    [b.x, b.y],
  );
}

/** Simpson's rule over s in [-1/2, 1/2]. */
function integrate(f: (s: number) => number, n = 64): number {
  let sum = f(-0.5) + f(0.5);
  for (let i = 1; i < n; i++) sum += (i % 2 ? 4 : 2) * f(-0.5 + i / n);
  return sum / (3 * n);
}

/**
 * Euler spiral (clothoid): curvature changes linearly along the length, the transition curve of
 * roads and railways and the base of Raph Levien's Spiro splines. In the chord's frame, with s in
 * [-1/2, 1/2]: θ(s) = a + k0·s + k1·s²/2. The end angles fix k0 and a; k1 is solved so the end
 * lands on the chord. Sampled into short straight segments, too short to see at 1 px.
 */
function euler(a: Anchor, b: Anchor): Relation {
  const chord = Math.atan2(b.y - a.y, b.x - a.x);
  const dist = Math.hypot(b.x - a.x, b.y - a.y);
  const th0 = wrap(rad(a.dir) - chord);
  const th1 = wrap(rad(b.dir) - chord);
  const k0 = th1 - th0;
  const theta = (k1: number) => (s: number) => (th0 + th1) / 2 - k1 / 8 + k0 * s + (k1 / 2) * s * s;
  const miss = (k1: number) => integrate((s) => Math.sin(theta(k1)(s)));
  // Start from the small-angle solution, then Newton.
  let k1 = 6 * (th0 + th1);
  for (let i = 0; i < 24; i++) {
    const m = miss(k1);
    if (Math.abs(m) < 1e-10) break;
    const slope = (miss(k1 + 1e-5) - miss(k1 - 1e-5)) / 2e-5;
    k1 -= m / slope;
  }
  const th = theta(k1);
  const length = dist / integrate((s) => Math.cos(th(s)));
  const points: number[][] = [[a.x, a.y]];
  let [x, y] = [a.x, a.y];
  const steps = 128;
  for (let i = 1; i <= steps; i++) {
    // Midpoint rule per step: the tangent halfway along the step.
    const ang = chord + th(-0.5 + (i - 0.5) / steps);
    x += (length / steps) * Math.cos(ang);
    y += (length / steps) * Math.sin(ang);
    points.push([x, y]);
  }
  points[steps] = [b.x, b.y];
  const d = points.map(([px, py], i) => `${i ? 'L' : 'M'}${f2(px)} ${f2(py)}`).join('');
  const curvature = Array.from({ length: SAMPLES + 1 }, (_, i) => (k0 + k1 * (-0.5 + i / SAMPLES)) / length);
  return { d, curvature };
}

export function relation(a: Anchor, b: Anchor, method: Method): Relation {
  return method === 'bezier' ? bezier(a, b) : method === 'hobby' ? hobby(a, b) : euler(a, b);
}

/** Curvature as a 1 px strip: zero on the middle line, every method of a case on one shared scale. */
export function curvatureStrip(values: number[], scale: number, width: number, height: number): string {
  const mid = height / 2;
  return values
    .map((k, i) => `${i ? 'L' : 'M'}${f2((width * i) / (values.length - 1))} ${f2(mid - (k / scale) * (mid - 2))}`)
    .join('');
}
