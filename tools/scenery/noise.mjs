/** Seeded noise for the scenery renderer: value noise, fBm, ridged fBm and cells. */

export function hash2(x, y, seed = 0) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function hash3(x, y, z) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1440662683);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);

// Smooth value noise, −1…1
export function noise2(x, y, seed = 0) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = fade(x - xi);
  const v = fade(y - yi);
  const a = hash2(xi, yi, seed);
  const b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed);
  const d = hash2(xi + 1, yi + 1, seed);
  return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 2 - 1;
}

export function noise3(x, y, z) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  const u = fade(x - xi);
  const v = fade(y - yi);
  const w = fade(z - zi);
  const face = (k) => {
    const a = hash3(xi, yi, k);
    const b = hash3(xi + 1, yi, k);
    const c = hash3(xi, yi + 1, k);
    const d = hash3(xi + 1, yi + 1, k);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const near = face(zi);
  return (near + (face(zi + 1) - near) * w) * 2 - 1;
}

// Each octave is turned a little, so the grid never shows
const COS = 0.8;
const SIN = 0.6;

export function fbm2(x, y, octaves, seed = 0, gain = 0.5) {
  let sum = 0;
  let amp = 1;
  let total = 0;
  for (let i = 0; i < octaves; i += 1) {
    sum += amp * noise2(x, y, seed + i);
    total += amp;
    amp *= gain;
    const nx = (COS * x - SIN * y) * 2.03;
    y = (SIN * x + COS * y) * 2.03;
    x = nx;
  }
  return sum / total;
}

export function ridged2(x, y, octaves, seed = 0, gain = 0.5) {
  let sum = 0;
  let amp = 1;
  let total = 0;
  for (let i = 0; i < octaves; i += 1) {
    const n = 1 - Math.abs(noise2(x, y, seed + i));
    sum += amp * n * n;
    total += amp;
    amp *= gain;
    const nx = (COS * x - SIN * y) * 2.1;
    y = (SIN * x + COS * y) * 2.1;
    x = nx;
  }
  return sum / total;
}

export function fbm3(x, y, z, octaves, gain = 0.5) {
  let sum = 0;
  let amp = 1;
  let total = 0;
  for (let i = 0; i < octaves; i += 1) {
    sum += amp * noise3(x, y, z);
    total += amp;
    amp *= gain;
    const nx = (COS * x - SIN * z) * 2.02;
    z = (SIN * x + COS * z) * 2.02 + 11.3;
    x = nx;
    y = y * 2.02 + 5.7;
  }
  return sum / total;
}

// Rounded tops scattered on a jittered grid (tree crowns, tussocks): 0…1
export function crowns(x, y, seed = 0) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  let best = 0;
  for (let j = -1; j <= 1; j += 1) {
    for (let i = -1; i <= 1; i += 1) {
      const cx = xi + i + 0.2 + 0.6 * hash2(xi + i, yi + j, seed);
      const cy = yi + j + 0.2 + 0.6 * hash2(xi + i, yi + j, seed + 9);
      const size = 0.45 + 0.45 * hash2(xi + i, yi + j, seed + 17);
      const d = ((x - cx) ** 2 + (y - cy) ** 2) / (size * size);
      if (d < 1) best = Math.max(best, Math.sqrt(1 - d) * size);
    }
  }
  return best;
}

export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
