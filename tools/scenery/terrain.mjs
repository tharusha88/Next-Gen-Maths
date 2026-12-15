/**
 * Terrain shaped the way real mountains are: land is pushed up while rivers
 * cut it down (the stream power law, solved implicitly from the valley floors
 * upwards), and slopes that get too steep slump. That is what gives the
 * branching ridges and gullies no sum of waves can.
 */
import { clamp, fbm2, hash2, noise2, ridged2 } from './noise.mjs';

const DX = [1, 1, 0, -1, -1, -1, 0, 1];
const DY = [0, 1, 1, 1, 0, -1, -1, -1];
const DIST = DX.map((dx, i) => Math.hypot(dx, DY[i]));

function evolve(h, nx, ny, uplift, { steps, dt, k, m, talus, cell, seed }) {
  const n = nx * ny;
  const receiver = new Int32Array(n);
  const away = new Float32Array(n);
  const area = new Float32Array(n);
  const count = new Int32Array(n + 1);
  const donors = new Int32Array(n);
  const order = new Int32Array(n);
  // Harder and softer rock: it wears at different rates and holds different slopes
  const hard = new Float32Array(n);
  for (let i = 0; i < n; i += 1) {
    const x = (i % nx) * cell;
    const y = ((i / nx) | 0) * cell;
    hard[i] = clamp(0.5 + 0.9 * fbm2(x / 46, y / 46, 4, seed + 120));
  }
  const edge = (i) => i % nx === 0 || i % nx === nx - 1 || i < nx || i >= n - nx;

  for (let step = 0; step < steps; step += 1) {
    // Water runs to the steepest neighbour
    count.fill(0);
    for (let i = 0; i < n; i += 1) {
      receiver[i] = i;
      if (edge(i)) continue;
      let best = 0;
      for (let d = 0; d < 8; d += 1) {
        const j = i + DX[d] + DY[d] * nx;
        // A little chance in the choice keeps streams off the grid's eight directions
        const slope = ((h[i] - h[j]) / DIST[d]) * (0.72 + 0.56 * hash2(i, d, step >> 3));
        if (slope > best) {
          best = slope;
          receiver[i] = j;
          away[i] = DIST[d] * cell;
        }
      }
      if (receiver[i] !== i) count[receiver[i] + 1] += 1;
    }
    for (let i = 0; i < n; i += 1) count[i + 1] += count[i];
    const fill = count.slice(0, n);
    for (let i = 0; i < n; i += 1) if (receiver[i] !== i) donors[fill[receiver[i]]++] = i;

    // Order every cell from the outlets upstream
    let size = 0;
    for (let i = 0; i < n; i += 1) if (receiver[i] === i) order[size++] = i;
    for (let a = 0; a < size; a += 1) {
      const i = order[a];
      for (let b = count[i]; b < count[i + 1]; b += 1) order[size++] = donors[b];
    }
    area.fill(cell * cell);
    for (let a = size - 1; a >= 0; a -= 1) if (receiver[order[a]] !== order[a]) area[receiver[order[a]]] += area[order[a]];

    for (let a = 0; a < size; a += 1) {
      const i = order[a];
      if (edge(i)) continue;
      const r = receiver[i];
      const raised = h[i] + uplift[i] * dt;
      if (r === i) {
        h[i] = raised;
        continue;
      }
      const f = (k * (1.5 - hard[i]) * dt * area[i] ** m) / away[i];
      h[i] = Math.min((raised + f * h[r]) / (1 + f), h[r] + talus * (0.55 + 0.95 * hard[i]) * away[i]);
    }
  }
}

export function sampleGrid(h, nx, ny, x, y) {
  x = clamp(x, 0, nx - 1.001);
  y = clamp(y, 0, ny - 1.001);
  const xi = x | 0;
  const yi = y | 0;
  const u = x - xi;
  const v = y - yi;
  const i = yi * nx + xi;
  return (h[i] * (1 - u) + h[i + 1] * u) * (1 - v) + (h[i + nx] * (1 - u) + h[i + nx + 1] * u) * v;
}

function upsample(h, nx, ny, factor) {
  const NX = nx * factor;
  const NY = ny * factor;
  const out = new Float32Array(NX * NY);
  for (let y = 0; y < NY; y += 1) for (let x = 0; x < NX; x += 1) out[y * NX + x] = sampleGrid(h, nx, ny, x / factor, y / factor);
  return { h: out, nx: NX, ny: NY };
}

// Twice the detail, with the ground bent slightly so no ridge runs dead straight
function warpedUpsample(h, nx, ny, cell, seed) {
  const NX = nx * 2;
  const NY = ny * 2;
  const out = new Float32Array(NX * NY);
  for (let y = 0; y < NY; y += 1) {
    for (let x = 0; x < NX; x += 1) {
      const wx = (x * cell) / 2;
      const wz = (y * cell) / 2;
      const bx = fbm2(wx / 60, wz / 60, 4, seed + 200) * 22 + fbm2(wx / 9, wz / 9, 3, seed + 210) * 3;
      const bz = fbm2(wx / 60, wz / 60, 4, seed + 220) * 22 + fbm2(wx / 9, wz / 9, 3, seed + 230) * 3;
      out[y * NX + x] = sampleGrid(h, nx, ny, (wx + bx) / cell, (wz + bz) / cell);
    }
  }
  return { h: out, nx: NX, ny: NY };
}

/**
 * width × depth in picture units (the mountain SVG is 1440 wide); upliftAt
 * gives the push at a point; the result has `detail` cells per unit.
 */
export function makeTerrain({ width, depth, upliftAt, seed, talus = 1.5, k = 0.05, m = 0.42, steps = 170 }) {
  let nx = Math.round(width / 4);
  let ny = Math.round(depth / 4);
  let h = new Float32Array(nx * ny);
  let cell = 4;
  for (let y = 0; y < ny; y += 1) for (let x = 0; x < nx; x += 1) h[y * nx + x] = 2 + fbm2(x / 14, y / 14, 4, seed) * 2;
  // Coarse to fine: big valleys first, then the gullies that feed them
  for (const [level, levelSteps] of [[0, steps], [1, Math.round(steps * 0.4)], [2, Math.round(steps * 0.16)]]) {
    if (level) {
      ({ h, nx, ny } = upsample(h, nx, ny, 2));
      cell /= 2;
      for (let i = 0; i < h.length; i += 1) h[i] += noise2((i % nx) / 3, ((i / nx) | 0) / 3, seed + 40 + level) * cell * 0.5;
    }
    const uplift = new Float32Array(nx * ny);
    for (let y = 0; y < ny; y += 1) {
      for (let x = 0; x < nx; x += 1) {
        const wx = x * cell;
        const wz = y * cell;
        uplift[y * nx + x] = upliftAt(wx, wz) * (0.75 + 0.5 * ridged2(wx / 210, wz / 210, 3, seed + 5));
      }
    }
    evolve(h, nx, ny, uplift, { steps: levelSteps, dt: 1, k, m, talus, cell, seed });
  }
  ({ h, nx, ny } = warpedUpsample(h, nx, ny, cell, seed));
  cell /= 2;
  return { h, nx, ny, cell };
}

// The small broken detail of bare rock, added once the mountain has its size
export function addCrags({ h, nx, ny, cell }, rough, seed) {
  for (let y = 0; y < ny; y += 1) {
    for (let x = 0; x < nx; x += 1) {
      const wx = x * cell;
      const wz = y * cell;
      const crag = ridged2(wx / 34, wz / 34, 5, seed + 60, 0.5) - 0.45;
      h[y * nx + x] += rough * (crag * 9 + fbm2(wx / 6, wz / 6, 4, seed + 80) * 2);
    }
  }
}
