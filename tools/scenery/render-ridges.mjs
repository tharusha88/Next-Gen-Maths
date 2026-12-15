/**
 * node tools/scenery/render-ridges.mjs <outDir> [ridge…] [--width 2400]
 * Renders each ridge, at night and at dawn, to raw RGBA (encode.py turns those
 * into WebP), and writes the near ridge's skyline for the climbing path.
 */
import fs from 'node:fs';
import os from 'node:os';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { crowns, fbm2, smooth } from './noise.mjs';
import { addCrags, makeTerrain, sampleGrid } from './terrain.mjs';
import { RIDGES } from './ridges.mjs';
import { LOOKS, display, ground, roughen, shade } from './looks.mjs';

const W = 1440;
const H = 640;
const MARGIN = 60; // ground beyond both sides of the picture

function buildGround(def) {
  const width = W + 2 * MARGIN;
  const terrain = makeTerrain({
    width, depth: def.depth, seed: def.seed, talus: def.talus,
    upliftAt: (x, z) => def.uplift(x - MARGIN, z),
  });
  const { nx, ny, cell } = terrain;
  let { h } = terrain;
  const top = new Float32Array(nx);
  const findTop = () => {
    top.fill(0);
    for (let y = 0; y < ny; y += 1) for (let x = 0; x < nx; x += 1) top[x] = Math.max(top[x], h[y * nx + x]);
  };
  findTop();
  if (def.summit) {
    // Slide the highest point under the summit the page expects
    const offset = top.indexOf(Math.max(...top)) * cell - MARGIN - def.summit;
    const moved = new Float32Array(h.length);
    for (let y = 0; y < ny; y += 1) {
      for (let x = 0; x < nx; x += 1) {
        const shift = offset * Math.exp(-(((x * cell - MARGIN - def.summit) / 260) ** 2));
        moved[y * nx + x] = sampleGrid(h, nx, ny, x + shift / cell, y);
      }
    }
    h = moved;
    findTop();
  }
  // Scale each slice so the skyline has the proportions the page needs,
  // smoothly, so the mountain keeps its own crags
  const reach = Math.round(def.gainWindow / cell);
  for (let x = 0; x < nx; x += 1) {
    let sum = 0;
    let weight = 0;
    for (let d = -reach; d <= reach; d += 4) {
      const i = Math.min(nx - 1, Math.max(0, x + d));
      const w = 1 - Math.abs(d) / (reach + 1);
      sum += top[i] * w;
      weight += w;
    }
    const gain = def.skyline(x * cell - MARGIN) / (sum / weight);
    for (let y = 0; y < ny; y += 1) h[y * nx + x] *= gain;
  }
  addCrags({ h, nx, ny, cell }, def.rough, def.seed);
  if (def.cap) {
    // Weathered flat on top: room for someone to stand
    for (let i = 0; i < h.length; i += 1) {
      const away = Math.abs((i % nx) * cell - MARGIN - def.summit);
      const limit = def.cap - 0.24 * away + 4 * fbm2((i % nx) / 34, ((i / nx) | 0) / 34, 4, 503);
      if (h[i] > limit - 8) h[i] = limit - 8 * Math.exp((limit - 8 - h[i]) / 8);
    }
  }
  // Trees and scrub where the ground is gentle enough to hold them
  const plants = new Float32Array(h.length);
  for (let y = 1; y < ny - 1; y += 1) {
    for (let x = 1; x < nx - 1; x += 1) {
      const i = y * nx + x;
      const slope = Math.hypot(h[i + 1] - h[i - 1], h[i + nx] - h[i - nx]) / (2 * cell);
      const wx = x * cell;
      const wz = y * cell;
      const patch = fbm2(wx / 60, wz / 60, 3, def.seed + 400);
      const cover = def.forest
        ? smooth(3.4, 1.6, slope + patch * 0.8)
        : smooth(1.9, 0.9, slope + patch) * smooth(330, 120, h[i] + patch * 160);
      if (cover > 0.02) plants[i] = cover * (crowns(wx / 4.6, wz / 4.6, def.seed) * 5 + crowns(wx / 2.1, wz / 2.1, def.seed + 3) * 1.3);
    }
  }
  for (let i = 0; i < h.length; i += 1) h[i] += plants[i];
  const shared = new Float32Array(new SharedArrayBuffer(h.length * 4));
  shared.set(h);
  return { h: shared, nx, ny, cell };
}

function renderRows({ name, grid, width, rows, images }) {
  const def = RIDGES[name];
  const { h, nx, ny, cell } = grid;
  const scale = width / W;
  const height = Math.round(H * scale);
  const mid = def.depth / 2;
  const at = (x, z) => sampleGrid(h, nx, ny, (x + MARGIN) / cell, (z + mid) / cell);
  const { distance: D, height: eye } = def.camera;
  const looks = def.looks.map((n) => LOOKS[n]);
  const SS = 2;

  const trace = (px, py) => {
    // Through the picture plane at z = 0, seen from far in front
    const dx = (px - W / 2) / D;
    const dy = (H - py - eye) / D;
    let z = -mid;
    for (let i = 0; i < 900 && z < mid; i += 1) {
      const x = W / 2 + dx * (z + D);
      const y = eye + dy * (z + D);
      const gap = y - at(x, z);
      if (gap < 0.04) return [x, at(x, z), z];
      z += Math.max(0.22, gap * 0.24);
    }
    return null;
  };

  const shadow = (x, y, z, light, softness) => {
    let lit = 1;
    let t = 1.2;
    for (let i = 0; i < 90 && lit > 0.01; i += 1) {
      const py = y + light[1] * t;
      if (py > 640) break;
      const pz = z + light[2] * t;
      if (Math.abs(pz) > mid) break;
      const gap = py - at(x + light[0] * t, pz);
      lit = Math.min(lit, 0.5 + (softness * gap) / t);
      t += Math.max(0.9, Math.abs(gap) * 0.45);
    }
    const s = Math.max(0, lit);
    return s * s * (3 - 2 * s);
  };

  const openness = (x, y, z, turn) => {
    let sum = 0;
    for (let a = 0; a < 8; a += 1) {
      const angle = ((a + turn) / 8) * Math.PI * 2;
      const cx = Math.cos(angle);
      const cz = Math.sin(angle);
      let horizon = 0;
      for (let t = 1.3; t < 130; t *= 1.9) horizon = Math.max(horizon, (at(x + cx * t, z + cz * t) - y) / t);
      sum += 1 - horizon / Math.sqrt(1 + horizon * horizon);
    }
    return sum / 8;
  };

  for (let row = rows[0]; row < rows[1]; row += 1) {
    for (let col = 0; col < width; col += 1) {
      const sums = looks.map(() => [0, 0, 0]);
      let hits = 0;
      for (let s = 0; s < SS * SS; s += 1) {
        const px = (col + ((s % SS) + 0.5) / SS) / scale;
        const py = (row + (((s / SS) | 0) + 0.5) / SS) / scale;
        const hit = trace(px, py);
        if (!hit) continue;
        hits += 1;
        const [x, y, z] = hit;
        const e = 0.6;
        const gx = (at(x + e, z) - at(x - e, z)) / (2 * e);
        const gz = (at(x, z + e) - at(x, z - e)) / (2 * e);
        const l = Math.hypot(gx, 1, gz);
        const normal = roughen([-gx / l, 1 / l, -gz / l], x, y, z, def.rough);
        const albedo = ground(x, z, y, normal[1], def.forest);
        const open = openness(x, y + 0.4, z, (s * 0.25 + col * 0.37 + row * 0.61) % 1) ** 1.35;
        looks.forEach((look, n) => {
          const lit = shadow(x, y + 0.5, z, look.light, look.softness);
          const rgb = shade(look, {
            albedo, normal, open, lit, height: y, x,
            distance: def.fog.distance + Math.max(0, z) * 0.0006, fogScale: def.fog.scale, fogAmount: def.fog.amount,
          });
          for (let c = 0; c < 3; c += 1) sums[n][c] += display(rgb[c]);
        });
      }
      const i = (row * width + col) * 4;
      images.forEach((image, n) => {
        const grain = (fbm2(col * 0.91, row * 0.87, 1, 7 + n) * 1.2) / 255;
        for (let c = 0; c < 3; c += 1) image[i + c] = hits ? Math.round(255 * Math.min(1, Math.max(0, sums[n][c] / hits + grain))) : 0;
        image[i + 3] = Math.round((255 * hits) / (SS * SS));
      });
    }
  }
  return height;
}

function skylineOf(image, width, height) {
  const points = [];
  for (let x = 0; x <= W; x += 8) {
    const col = Math.min(width - 1, Math.round((x * width) / W));
    let row = 0;
    while (row < height - 1 && image[(row * width + col) * 4 + 3] < 128) row += 1;
    points.push(+((row * W) / width).toFixed(1));
  }
  return points;
}

async function main() {
  const args = process.argv.slice(2);
  const flag = args.indexOf('--width');
  const width = flag >= 0 ? Number(args.splice(flag, 2)[1]) : 2400;
  const [out, ...names] = args;
  fs.mkdirSync(out, { recursive: true });
  for (const name of names.length ? names : Object.keys(RIDGES)) {
    const started = Date.now();
    const grid = buildGround(RIDGES[name]);
    const height = Math.round((H * width) / W);
    const images = RIDGES[name].looks.map(() => new Uint8ClampedArray(new SharedArrayBuffer(width * height * 4)));
    // Small strips handed out in turn, so every core stays busy to the end
    let next = 0;
    const strip = 8;
    const run = () =>
      new Promise((resolve, reject) => {
        const worker = new Worker(new URL(import.meta.url), { workerData: { name, grid, width, images } });
        const give = () => {
          if (next >= height) return worker.postMessage(null);
          worker.postMessage([next, Math.min(height, (next += strip))]);
          return undefined;
        };
        worker.on('message', give);
        worker.on('error', reject);
        worker.on('exit', resolve);
        give();
      });
    await Promise.all(Array.from({ length: os.cpus().length }, run));
    RIDGES[name].looks.forEach((look, n) => {
      fs.writeFileSync(`${out}/${name}-${look}.${width}x${height}.rgba`, Buffer.from(images[n].buffer));
    });
    fs.writeFileSync(`${out}/${name}-skyline.json`, JSON.stringify(skylineOf(images[0], width, height)));
    console.log(name, `${((Date.now() - started) / 1000).toFixed(0)}s`);
  }
}

if (isMainThread) await main();
else {
  parentPort.on('message', (rows) => {
    if (!rows) return process.exit(0);
    renderRows({ ...workerData, rows });
    return parentPort.postMessage('done');
  });
}
