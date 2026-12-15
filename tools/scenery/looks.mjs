/**
 * How the same ground looks at two hours: lit by the moon, and at dawn with
 * the sun just behind the summit. Colours are linear light. Directions point
 * towards the light: x right, y up, z away from the viewer.
 */
import { clamp, fbm2, fbm3, mix, smooth } from './noise.mjs';

const unit = (v) => {
  const l = Math.hypot(...v);
  return v.map((c) => c / l);
};

export const LOOKS = {
  night: {
    light: unit([-0.72, 0.5, -0.3]),
    lightColour: [0.135, 0.185, 0.3],
    softness: 14,
    sky: [0.02, 0.032, 0.07],
    front: [0.006, 0.009, 0.02],
    rim: [0.07, 0.11, 0.2],
    fog: [0.018, 0.031, 0.072],
    saturation: 0.45,
    exposure: 1,
  },
  dawn: {
    light: unit([0.1, 0.13, 0.98]),
    lightColour: [3.4, 1.65, 0.62],
    softness: 7,
    sky: [0.25, 0.17, 0.2],
    front: [0.04, 0.033, 0.055],
    rim: [1.5, 0.72, 0.28],
    fog: [0.98, 0.46, 0.27],
    saturation: 0.95,
    exposure: 0.8,
  },
};

// Broken rock: cracks and ledges finer than the ground itself, strongest on
// steep faces where no soil covers them
const relief = (x, y, z) => {
  const ledges = fbm3(x / 9, y / 3.6, z / 9, 4, 0.55);
  return ledges - 0.8 * Math.abs(fbm3(x / 4.6, y / 8, z / 4.6, 3, 0.55));
};
export function roughen(normal, x, y, z, amount) {
  const strength = 1.05 * amount * smooth(0.85, 0.45, normal[1]) + 0.05;
  const e = 0.45;
  const here = relief(x, y, z);
  const bumped = [
    normal[0] - strength * (relief(x + e, y, z) - here) / e,
    normal[1] - strength * (relief(x, y + e, z) - here) / e,
    normal[2] - strength * (relief(x, y, z + e) - here) / e,
  ];
  return unit(bumped);
}

// Rock, scree, grass and scrub, chosen by slope and height
export function ground(x, z, height, normalY, forest) {
  const broad = fbm2(x / 70, z / 70, 4, 301);
  const fine = fbm3(x / 5, height / 4, z / 5, 4, 0.58);
  const bands = fbm2(x / 160, (height + broad * 26) / 8, 3, 321);
  const rockTone = 0.2 + 0.075 * bands + 0.11 * fine + 0.05 * broad;
  const rock = [rockTone * 1.06, rockTone, rockTone * 0.9];
  const grassTone = 0.75 + 0.45 * fine + 0.3 * broad;
  const grass = [0.105 * grassTone, 0.112 * grassTone, 0.05 * grassTone];
  const leaf = [0.036 * grassTone, 0.054 * grassTone, 0.028 * grassTone];
  const green = smooth(0.5, 0.74, normalY + 0.16 * broad + 0.1 * fine);
  const low = clamp(forest + smooth(260, 60, height + 120 * broad));
  return [0, 1, 2].map((c) => mix(rock[c], mix(grass[c], leaf[c], low), green));
}

export function shade(look, { albedo, normal, open, lit, height, distance, fogScale, fogAmount, x, fogTint = 1 }) {
  const [nx, ny, nz] = normal;
  const l = look.light;
  const facing = Math.max(0, nx * l[0] + ny * l[1] + nz * l[2]) * lit;
  const up = 0.5 + 0.5 * ny;
  // Grazing light catching the edges that turn away from us towards the light
  const edge = (1 - clamp(-nz)) ** 4 * (0.25 + 0.75 * lit) * smooth(-0.2, 0.6, nx * l[0] + ny * l[1] + nz * l[2]);
  const grey = albedo[0] * 0.3 + albedo[1] * 0.55 + albedo[2] * 0.15;
  // Mist lies in the valleys, in drifting banks
  const bank = 0.75 + 0.6 * fbm2(x / 190, height / 46, 4, 401);
  const mist = 1 - Math.exp(-fogAmount * bank * Math.exp(-Math.max(0, height) / fogScale) - distance);
  return [0, 1, 2].map((c) => {
    const a = mix(grey, albedo[c], look.saturation);
    const light = look.lightColour[c] * facing + look.sky[c] * up * open + look.front[c] * open + look.rim[c] * edge * 0.55;
    return mix(a * light * Math.PI * 0.8, look.fog[c] * fogTint, mist) * look.exposure;
  });
}

// Film-like shoulder, then sRGB
export function display(c) {
  const t = clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14));
  return t <= 0.0031308 ? t * 12.92 : 1.055 * t ** (1 / 2.4) - 0.055;
}
