/**
 * node tools/scenery/render-student.mjs <outDir>
 * The student as a small 3D figure with a child's proportions, school bag,
 * shirt and shorts, modelled from rounded shapes and lit two ways: at night by
 * the moon behind and the light they follow; at dawn by the sun behind them.
 * Frames, left to right: eight steps of a walk, standing, arms raised.
 */
import fs from 'node:fs';
import { clamp, fbm3, mix } from './noise.mjs';

const FRAME = 200; // px, square
const FRAMES = 10;
const SPAN = 1.55; // figure units across a frame; the student is 1.2 tall
const FEET = 0.1; // ground line, up from the frame's bottom edge

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a) => a.map((c) => c / Math.hypot(...a));

function limb(p, a, b, ra, rb) {
  const pa = sub(p, a);
  const ba = sub(b, a);
  const t = clamp(dot(pa, ba) / dot(ba, ba));
  return Math.hypot(pa[0] - ba[0] * t, pa[1] - ba[1] * t, pa[2] - ba[2] * t) - mix(ra, rb, t);
}
function ball(p, c, r) {
  const q = [(p[0] - c[0]) / r[0], (p[1] - c[1]) / r[1], (p[2] - c[2]) / r[2]];
  const k = Math.hypot(...q);
  return (k - 1) * Math.min(...r);
}
function box(p, c, half, round, lean = 0) {
  const x = p[0] - c[0];
  const y = p[1] - c[1];
  const q = [Math.abs(x * Math.cos(lean) - y * Math.sin(lean)) - half[0], Math.abs(x * Math.sin(lean) + y * Math.cos(lean)) - half[1], Math.abs(p[2] - c[2]) - half[2]];
  return Math.hypot(Math.max(q[0], 0), Math.max(q[1], 0), Math.max(q[2], 0)) + Math.min(Math.max(...q), 0) - round;
}
const blend = (a, b, k) => {
  const h = clamp(0.5 + (0.5 * (b - a)) / k);
  return mix(b, a, h) - k * h * (1 - h);
};

const bendTo = (from, length, angle) => [from[0] + Math.sin(angle) * length, from[1] - Math.cos(angle) * length, from[2]];

// The joints for one frame. x is the way they walk, y up, z towards us.
function poseFor(frame) {
  if (frame === 9) return { cheer: true, lean: 0, lift: 0, legs: [[0.06, 0.02], [-0.06, 0.02]], arms: [] };
  if (frame === 8) return { lean: 0.02, lift: 0, legs: [[0.05, 0.03], [-0.04, 0.05]], arms: [[0.03, 0.12], [-0.05, 0.1]] };
  const phase = (frame / 8) * Math.PI * 2;
  const leg = (p) => [0.14 + 0.5 * Math.sin(p), Math.max(0.08, 0.28 + 0.62 * Math.cos(p + 0.35))];
  const arm = (p) => [-0.5 * Math.sin(p) * 0.8, 0.35 + 0.15 * Math.sin(p)];
  return { lean: 0.14, lift: 0, legs: [leg(phase), leg(phase + Math.PI)], arms: [arm(phase), arm(phase + Math.PI)] };
}

function buildFigure(frame) {
  const pose = poseFor(frame);
  const side = pose.cheer ? [1, 0, 0] : [0, 0, 1]; // which way the shoulders run
  const along = (c, d) => [c[0] + side[0] * d, c[1], c[2] + side[2] * d];
  const legs = pose.legs.map(([thigh, knee], i) => {
    const hip = along([0, 0.56, 0], (i ? -1 : 1) * 0.062);
    if (pose.cheer) hip[0] *= 1;
    const spread = pose.cheer ? (i ? -0.1 : 0.1) : thigh;
    const mid = bendTo(hip, 0.26, spread);
    const foot = bendTo(mid, 0.26, pose.cheer ? spread * 0.5 : thigh - knee);
    return { hip, mid, foot };
  });
  const low = Math.min(...legs.map((l) => l.foot[1]));
  const drop = low - 0.035;
  const down = (p) => [p[0], p[1] - drop, p[2]];
  legs.forEach((l) => Object.assign(l, { hip: down(l.hip), mid: down(l.mid), foot: down(l.foot) }));
  const hips = down([0, 0.58, 0]);
  const chest = [hips[0] + Math.sin(pose.lean) * 0.28, hips[1] + 0.27, 0];
  const neck = [chest[0] + Math.sin(pose.lean) * 0.1, chest[1] + 0.1, 0];
  const head = [neck[0] + 0.015, neck[1] + 0.135, 0];
  const arms = pose.cheer
    ? [1, -1].map((s) => ({ top: [chest[0] + s * 0.12, chest[1] + 0.045, 0], elbow: [s * 0.235, chest[1] + 0.2, 0.02], hand: [s * 0.27, chest[1] + 0.42, 0.03] }))
    : pose.arms.map(([upper, fore], i) => {
        const top = [chest[0], chest[1] + 0.045, i ? -0.135 : 0.135];
        const elbow = bendTo(top, 0.17, upper);
        return { top, elbow, hand: bendTo(elbow, 0.16, upper + fore) };
      });
  const toe = pose.cheer ? [0, 0, 0.07] : [0.075, 0.004, 0];
  const wide = pose.cheer ? [0.125, 0.085] : [0.085, 0.125];

  // Distance and material: 0 skin, 1 hair, 2 shirt, 3 shorts, 4 shoes, 5 bag, 6 socks
  return (p) => {
    let best = 9;
    let what = 0;
    const add = (d, m) => {
      if (d < best) {
        best = d;
        what = m;
      }
    };
    add(blend(ball(p, head, [0.088, 0.108, 0.086]), limb(p, neck, head, 0.036, 0.036), 0.03), 0);
    const hair = Math.max(ball(p, [head[0] - 0.012, head[1] + 0.02, 0], [0.101, 0.112, 0.099]), head[1] + 0.012 - (p[1] + (p[0] - head[0]) * (pose.cheer ? 0 : -0.55) + (pose.cheer ? -0.03 : 0)));
    add(hair + 0.004 * fbm3(p[0] * 60, p[1] * 60, p[2] * 60, 2), 1);
    const waist = ball(p, [hips[0], hips[1] + 0.03, 0], [wide[0] * 1.02, 0.1, wide[1] * 0.96]);
    const ribs = ball(p, chest, [wide[0] * 1.1, 0.165, wide[1] * 1.08]);
    const folds = 0.007 * fbm3(p[0] * 14, p[1] * 22, p[2] * 14, 3);
    let shirt = blend(waist, ribs, 0.1);
    for (const a of arms) shirt = blend(shirt, limb(p, a.top, [mix(a.top[0], a.elbow[0], 0.75), mix(a.top[1], a.elbow[1], 0.75), mix(a.top[2], a.elbow[2], 0.75)], 0.05, 0.05), 0.035);
    add(shirt + folds, 2);
    for (const a of arms) {
      add(blend(limb(p, a.top, a.elbow, 0.034, 0.029), limb(p, a.elbow, a.hand, 0.029, 0.021), 0.02), 0);
      add(ball(p, a.hand, [0.026, 0.032, 0.024]), 0);
    }
    let shorts = ball(p, [hips[0], hips[1] - 0.03, 0], [wide[0] * 1.05, 0.085, wide[1] * 1.0]);
    for (const l of legs) shorts = blend(shorts, limb(p, l.hip, [mix(l.hip[0], l.mid[0], 0.86), mix(l.hip[1], l.mid[1], 0.86), l.hip[2]], 0.066, 0.06), 0.03);
    add(shorts + folds, 3);
    for (const l of legs) {
      add(blend(limb(p, l.hip, l.mid, 0.05, 0.04), limb(p, l.mid, l.foot, 0.04, 0.027), 0.02), 0);
      add(limb(p, [mix(l.mid[0], l.foot[0], 0.62), mix(l.mid[1], l.foot[1], 0.62), l.foot[2]], l.foot, 0.035, 0.031), 6);
      add(limb(p, [l.foot[0] - toe[0] * 0.25, l.foot[1] - 0.008, l.foot[2]], [l.foot[0] + toe[0], l.foot[1] - 0.012 + toe[1], l.foot[2] + toe[2]], 0.035, 0.028), 4);
    }
    if (pose.cheer) {
      add(box(p, [0, chest[1] - 0.03, -0.14], [0.09, 0.13, 0.03], 0.03), 5);
      for (const s of [1, -1]) add(limb(p, [s * 0.075, chest[1] + 0.13, 0.03], [s * 0.085, chest[1] - 0.1, 0.085], 0.015, 0.015), 5);
    } else {
      add(box(p, [chest[0] - 0.15, chest[1] - 0.035, 0], [0.042, 0.125, 0.08], 0.032, pose.lean), 5);
      add(box(p, [chest[0] - 0.215, chest[1] - 0.085, 0], [0.014, 0.05, 0.058], 0.018, pose.lean), 5);
      add(limb(p, [chest[0] - 0.06, chest[1] + 0.135, 0.085], [chest[0] + 0.075, chest[1] + 0.03, 0.1], 0.016, 0.016), 5);
      add(limb(p, [chest[0] + 0.075, chest[1] + 0.03, 0.1], [chest[0] - 0.08, chest[1] - 0.12, 0.112], 0.014, 0.014), 5);
    }
    return [best, what];
  };
}

const ALBEDO = [[0.3, 0.165, 0.1], [0.018, 0.013, 0.011], [0.72, 0.73, 0.75], [0.05, 0.075, 0.19], [0.03, 0.03, 0.034], [0.26, 0.055, 0.05], [0.6, 0.6, 0.62]];

// Several lights each: [direction to the light, colour, how far it wraps round]
const LOOKS = {
  night: {
    lights: [[unit([-0.55, 0.75, -0.25]), [0.36, 0.5, 0.85], 0.25], [unit([0.95, 0.05, 0.35]), [0.62, 0.92, 1.0], 0.2], [unit([-0.2, 0.4, 0.9]), [0.07, 0.1, 0.19], 0.5]],
    sky: [0.05, 0.075, 0.15], rim: [0.3, 0.46, 0.75],
  },
  dawn: {
    lights: [[unit([0.15, 0.35, -0.92]), [3.6, 1.8, 0.75], 0.15], [unit([-0.3, 0.5, 0.8]), [0.09, 0.07, 0.1], 0.5]],
    sky: [0.12, 0.085, 0.09], rim: [1.9, 0.95, 0.36],
  },
};
const display = (c) => {
  const t = clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14));
  return t <= 0.0031308 ? t * 12.92 : 1.055 * t ** (1 / 2.4) - 0.055;
};

const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const width = FRAME * FRAMES;
const SS = 3;
const looks = Object.values(LOOKS);
const images = looks.map(() => Buffer.alloc(width * FRAME * 4));
for (let frame = 0; frame < FRAMES; frame += 1) {
  const figure = buildFigure(frame);
  const distance = (x, y, z) => figure([x, y, z])[0];
  for (let row = 0; row < FRAME; row += 1) {
    for (let col = 0; col < FRAME; col += 1) {
      const sums = looks.map(() => [0, 0, 0]);
      let hits = 0;
      for (let s = 0; s < SS * SS; s += 1) {
        const x = ((col + ((s % SS) + 0.5) / SS) / FRAME - 0.5) * SPAN;
        const y = (1 - (row + (((s / SS) | 0) + 0.5) / SS) / FRAME) * SPAN - FEET;
        let z = 0.6;
        let hit = null;
        for (let i = 0; i < 80 && z > -0.6; i += 1) {
          const [d, m] = figure([x, y, z]);
          if (d < 0.0015) {
            hit = m;
            break;
          }
          z -= d * 0.8;
        }
        if (hit === null) continue;
        hits += 1;
        const e = 0.003;
        const n = unit([distance(x + e, y, z) - distance(x - e, y, z), distance(x, y + e, z) - distance(x, y - e, z), distance(x, y, z + e) - distance(x, y, z - e)]);
        const open = clamp(distance(x + n[0] * 0.05, y + n[1] * 0.05, z + n[2] * 0.05) / 0.05, 0.15, 1);
        looks.forEach((look, k) => {
          const edge = (1 - clamp(n[2])) ** 3;
          const shadows = look.lights.map(([dir]) => {
            let lit = 1;
            for (let t = 0.03; t < 0.6 && lit > 0; ) {
              const d = distance(x + n[0] * 0.01 + dir[0] * t, y + n[1] * 0.01 + dir[1] * t, z + n[2] * 0.01 + dir[2] * t);
              lit = Math.min(lit, clamp((12 * d) / t + 0.1));
              t += Math.max(0.012, d);
            }
            return lit;
          });
          for (let c = 0; c < 3; c += 1) {
            let light = look.sky[c] * open * (0.6 + 0.4 * n[1]);
            look.lights.forEach(([dir, colour, wrap], l) => {
              light += colour[c] * Math.max(0, (dot(n, dir) + wrap) / (1 + wrap)) * mix(0.12, 1, shadows[l]);
            });
            sums[k][c] += display(ALBEDO[hit][c] * light + look.rim[c] * edge * open * 0.16);
          }
        });
      }
      const i = (row * width + frame * FRAME + col) * 4;
      images.forEach((image, k) => {
        for (let c = 0; c < 3; c += 1) image[i + c] = hits ? (255 * sums[k][c]) / hits : 0;
        image[i + 3] = (255 * hits) / (SS * SS);
      });
    }
  }
}
Object.keys(LOOKS).forEach((look, k) => fs.writeFileSync(`${out}/student-${look}.${width}x${FRAME}.rgba`, images[k]));
console.log('student');
