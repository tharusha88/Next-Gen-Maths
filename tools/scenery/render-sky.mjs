/**
 * node tools/scenery/render-sky.mjs <outDir> [sky…] [--width 1600]
 * The skies behind the story: the Milky Way, then lit cloud at first light,
 * at sunrise and in the morning. Clouds are marched through as a real layer
 * with height, so they thin out and crowd together towards the horizon, and
 * each is lit through the cloud between it and the sun.
 */
import fs from 'node:fs';
import os from 'node:os';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { clamp, fbm2, fbm3, mix, smooth } from './noise.mjs';

const ASPECT = 1.6;

// Gradients keep the colours the page's text was checked against. `sun` is in
// picture units (x 0…1.6, y 0…1 down); cover is how much of the sky is cloud.
const SKIES = {
  predawn: {
    stops: [[0, [16, 13, 50]], [0.45, [44, 30, 84]], [0.8, [84, 44, 98]], [1, [124, 62, 100]]],
    sun: [0.8, 1.12], cover: 0.46, density: 1.0, lit: [186, 92, 110], shade: [30, 21, 62], glow: [206, 100, 104], glowSize: 0.46, strength: 0.66, seed: 3,
  },
  sunrise: {
    stops: [[0, [240, 206, 156]], [0.35, [252, 204, 134]], [0.7, [255, 176, 102]], [1, [250, 138, 88]]],
    sun: [0.8, 0.74], cover: 0.47, density: 0.95, lit: [255, 238, 204], shade: [214, 138, 108], glow: [255, 244, 206], glowSize: 0.5, strength: 0.72, seed: 12,
  },
  morning: {
    stops: [[0, [8, 38, 84]], [0.5, [12, 62, 114]], [1, [18, 80, 136]]],
    sun: [1.2, 0.3], cover: 0.45, density: 0.8, lit: [70, 120, 170], shade: [16, 58, 106], glow: [44, 98, 154], glowSize: 0.5, strength: 0.62, seed: 21,
  },
};

function gradient(stops, t) {
  let i = 0;
  while (i < stops.length - 2 && t > stops[i + 1][0]) i += 1;
  const [a, from] = stops[i];
  const [b, to] = stops[i + 1];
  const u = smooth(a, b, t) * 0.5 + clamp((t - a) / (b - a)) * 0.5;
  return from.map((c, k) => mix(c, to[k], u));
}

function cloudDensity(x, y, z, sky) {
  const warp = fbm2(x * 0.5, z * 0.5, 3, sky.seed) * 0.8;
  const base = fbm3(x * 1.15 + warp, y * 1.7 + sky.seed * 7, z * 1.7 + warp, 6, 0.55) * 0.5 + 0.5;
  const shape = 1 - ((y - 0.5) * 2) ** 2; // thinner at the layer's top and bottom
  return clamp((base - (1 - sky.cover)) * 5.2 * shape);
}

function cloudySky(sky, u, v) {
  const colour = gradient(sky.stops, v);
  const sunDistance = Math.hypot(u - sky.sun[0], (v - sky.sun[1]) * 1.1);
  const glow = Math.exp(-((sunDistance / sky.glowSize) ** 1.35) * 1.6);
  for (let c = 0; c < 3; c += 1) colour[c] = mix(colour[c], sky.glow[c], glow * 0.55);

  const up = 1.04 - v; // how far above the horizon we look
  if (up < 0.02) return colour;
  const slope = up * 0.9 + 0.035;
  const reach = 1 / slope;
  const dx = (u - 0.8) * 1.5;
  let through = 1;
  const sum = [0, 0, 0];
  const steps = 26;
  const toSun = [sky.sun[0] - u, 0, 0];
  for (let i = 0; i < steps; i += 1) {
    const layer = (i + 0.5) / steps;
    const t = reach * (1.5 + layer * 0.75);
    const x = dx * t;
    const z = t * 1.2;
    const d = cloudDensity(x, layer, z, sky);
    if (d < 0.01) continue;
    let between = 0;
    for (let s = 1; s <= 4; s += 1) {
      between += cloudDensity(x + toSun[0] * s * 0.22, layer - s * 0.05, z + s * 0.2, sky);
    }
    const light = Math.exp(-between * 0.85) * (0.6 + 0.75 * glow) + 0.12;
    const alpha = 1 - Math.exp(-d * sky.density * 0.42);
    for (let c = 0; c < 3; c += 1) {
      const body = mix(sky.shade[c], sky.lit[c], clamp(light));
      sum[c] += through * alpha * body;
    }
    through *= 1 - alpha;
    if (through < 0.02) break;
  }
  // Far cloud melts into the haze on the horizon
  const haze = smooth(0.03, 0.3, up) * sky.strength;
  return colour.map((c, k) => mix(c, sum[k] + c * through, haze));
}

// The Milky Way as light to add to the night: a tilted band with dark lanes
function milkyWay(u, v) {
  const a = -0.62;
  const x = (u - 0.95) * Math.cos(a) - (v - 0.36) * Math.sin(a);
  const y = (u - 0.95) * Math.sin(a) + (v - 0.36) * Math.cos(a);
  const bend = y + 0.05 * fbm2(x * 3, 4.2, 3, 31);
  const band = Math.exp(-((bend / 0.17) ** 2));
  const core = Math.exp(-((bend / 0.07) ** 2)) * Math.exp(-(((x + 0.05) / 0.55) ** 2));
  const cloud = fbm2(x * 5, y * 8, 6, 33, 0.58) * 0.5 + 0.5;
  const lanes = smooth(0.4, 0.66, fbm2(x * 4 + 9, y * 11, 6, 37, 0.6) * 0.5 + 0.5 + Math.abs(bend) * 1.6);
  const light = (band * 0.5 * cloud ** 1.5 + core * 0.6 * cloud) * (0.5 + 0.5 * lanes);
  const fade = smooth(1, 0.55, v);
  const air = 0.03 * smooth(0.2, 1, v); // faint glow low in the sky
  return [
    (light * mix(118, 190, core) + air * 70) * fade,
    (light * mix(142, 178, core) + air * 150) * fade,
    (light * mix(205, 190, core) + air * 190) * fade,
  ];
}

function renderRows(name, width, height, image, rows) {
  for (let row = rows[0]; row < rows[1]; row += 1) {
    for (let col = 0; col < width; col += 1) {
      const u = ((col + 0.5) / width) * ASPECT;
      const v = (row + 0.5) / height;
      const rgb = name === 'milkyway' ? milkyWay(u, v) : cloudySky(SKIES[name], u, v);
      const i = (row * width + col) * 4;
      // A little grain hides banding in the smooth parts
      const grain = (Math.sin(col * 12.9898 + row * 78.233) * 43758.5453) % 1;
      for (let c = 0; c < 3; c += 1) image[i + c] = Math.round(clamp(rgb[c] + grain * 0.8, 0, 255));
      image[i + 3] = 255;
    }
  }
}

if (isMainThread) {
  const args = process.argv.slice(2);
  const flag = args.indexOf('--width');
  const width = flag >= 0 ? Number(args.splice(flag, 2)[1]) : 1600;
  const height = Math.round(width / ASPECT);
  const [out, ...names] = args;
  fs.mkdirSync(out, { recursive: true });
  for (const name of names.length ? names : ['milkyway', ...Object.keys(SKIES)]) {
    const image = new Uint8ClampedArray(new SharedArrayBuffer(width * height * 4));
    let next = 0;
    const run = () =>
      new Promise((resolve, reject) => {
        const worker = new Worker(new URL(import.meta.url), { workerData: { name, width, height, image } });
        const give = () => worker.postMessage(next >= height ? null : [next, Math.min(height, (next += 8))]);
        worker.on('message', give);
        worker.on('error', reject);
        worker.on('exit', resolve);
        give();
      });
    await Promise.all(Array.from({ length: os.cpus().length }, run));
    fs.writeFileSync(`${out}/sky-${name}.${width}x${height}.rgba`, Buffer.from(image.buffer));
    console.log(name);
  }
} else {
  const { name, width, height, image } = workerData;
  parentPort.on('message', (rows) => {
    if (!rows) return process.exit(0);
    renderRows(name, width, height, image, rows);
    return parentPort.postMessage('done');
  });
}
