import points from './near-skyline.json';

/**
 * The near mountain's real skyline, measured from the render by
 * tools/scenery/render-ridges.mjs: one height every 8 units across the
 * 1440 × 640 picture, y pointing down.
 */
const STEP = 8;

const at = (i) => points[Math.min(points.length - 1, Math.max(0, i))];

// Smoothed over a few steps: a path worn by feet does not follow every stone
const worn = points.map((_, i) => (at(i - 2) + 2 * at(i - 1) + 3 * at(i) + 2 * at(i + 1) + at(i + 2)) / 9);

export function skylineAt(x) {
  const t = Math.min(worn.length - 1.001, Math.max(0, x / STEP));
  const i = Math.floor(t);
  return worn[i] + (worn[i + 1] - worn[i]) * (t - i);
}
