/**
 * The three ridges behind the story, in the picture units MathMountain.jsx
 * uses (1440 × 640). The near one is the mountain the student climbs: its
 * skyline keeps the bell-curve proportions the page was laid out around.
 */
import { fbm2 } from './noise.mjs';

const bell = (x, centre, width) => Math.exp(-(((x - centre) / width) ** 2));

export const RIDGES = {
  near: {
    seed: 11,
    depth: 1000,
    talus: 1.05,
    summit: 720,
    cap: 532,
    uplift: (x, z) =>
      6 * bell(x, 720, 310) * bell(z, 500, 250) + 1.2 * bell(x, 470, 170) * bell(z, 440, 130) + 0.1,
    skyline: (x) => 505 * bell(x, 720, x < 720 ? 330 : 318) + 22 * bell(x, 720, 46) + 14,
    gainWindow: 60,
    rough: 1,
    forest: 0,
    camera: { distance: 2500, height: 250 },
    fog: { scale: 78, amount: 1.3, distance: 0 },
    looks: ['night', 'dawn'],
  },
  middle: {
    seed: 23,
    depth: 900,
    talus: 0.6,
    uplift: (x, z) => 5 * bell(z, 460, 230) * (0.75 + 0.5 * fbm2(x / 230, 3.1, 3, 77)) + 0.04,
    skyline: (x) => 232 + 62 * Math.sin(x / 150 + 2.1) + 34 * fbm2(x / 90, 1.7, 3, 91),
    gainWindow: 110,
    rough: 0.28,
    forest: 1,
    camera: { distance: 3600, height: 240 },
    fog: { scale: 110, amount: 1.5, distance: 0.34 },
    looks: ['night', 'dawn'],
  },
  far: {
    seed: 37,
    depth: 1000,
    talus: 0.55,
    uplift: (x, z) => 6 * bell(z, 510, 270) * (0.75 + 0.5 * fbm2(x / 260, 8.3, 3, 57)) + 0.04,
    skyline: (x) => 338 + 72 * Math.sin(x / 190 + 0.6) + 40 * fbm2(x / 110, 5.2, 3, 41),
    gainWindow: 110,
    rough: 0.16,
    forest: 1,
    camera: { distance: 5200, height: 260 },
    fog: { scale: 190, amount: 1.7, distance: 0.95 },
    looks: ['night', 'dawn'],
  },
};
