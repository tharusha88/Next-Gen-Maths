/**
 * Where the climber's light is for a given story position. It is the drop of
 * light that fell from Sir's hands in chapter 1:
 * - 1.0 → 1.2: after "I can't", it drops in and lands at the foot of the path
 * - 1.2 → 3.9: it climbs the lit path with the student
 * - 3.9 → 4.2: from the summit it rises into the sun and fades there
 * Everything is in the mountain's SVG units (1440 × 640, y pointing down).
 */
const FALL = [1.0, 1.2];
const CLIMB_END = 3.9;
const RISE_END = 4.2;
const FALL_HEIGHT = 280;
const GLOW_RADIUS = 34;
// It floats at about the height of the student's hand
const HOVER = 15;

function clamp01(x) {
  return Math.min(1, Math.max(0, x));
}

function smooth(x) {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
}

// The glow warms from cyan to gold as it climbs, like the lit path
const COOL = [165, 243, 252];
const WARM = [253, 230, 138];
function tint(amount) {
  const mix = (i) => Math.round(COOL[i] + (WARM[i] - COOL[i]) * clamp01(amount));
  return `rgb(${mix(0)}, ${mix(1)}, ${mix(2)})`;
}

function pointOnPath(path, amount) {
  return path.getPointAtLength(path.getTotalLength() * clamp01(amount));
}

export function placeWalker(position, { path, walker, trail, lamps, pool, climbed, sunY, summitX }) {
  if (!path || !walker || !trail || !path.getTotalLength) return;
  const glow = walker.querySelector('[data-glow]');

  let x;
  let y;
  let opacity = 1;
  let trailOpacity = 0;
  let trailDown = false;
  let glowScale = 1;
  let warmth = 0;
  let hover = HOVER;
  let onGround = 1; // how much of its light falls on the path

  // The lamps along the path come on as the light passes them
  const reached = position >= CLIMB_END ? summitX : position < FALL[1] ? 0 : pointOnPath(path, climbed).x;
  lamps?.setAttribute('width', reached.toFixed(1));

  if (position <= FALL[0] || position >= RISE_END) {
    walker.style.opacity = '0';
    if (pool) pool.style.opacity = '0';
    return;
  }

  if (position < FALL[1]) {
    // Falling, speeding up, onto the foot of the path
    const t = (position - FALL[0]) / (FALL[1] - FALL[0]);
    const foot = pointOnPath(path, 0);
    x = foot.x;
    y = foot.y - FALL_HEIGHT * (1 - t * t);
    opacity = smooth(t / 0.3);
    trailOpacity = t < 0.95 ? 0.9 : 0;
    onGround = t ** 3;
  } else if (position <= CLIMB_END) {
    const point = pointOnPath(path, climbed);
    x = point.x;
    y = point.y;
    warmth = climbed;
  } else {
    // Rising from the summit into the sun, growing as it joins the light
    const t = (position - CLIMB_END) / (RISE_END - CLIMB_END);
    const summit = pointOnPath(path, 1);
    const eased = smooth(t);
    x = summit.x + (summitX - summit.x) * eased;
    y = summit.y + (sunY - summit.y) * eased;
    opacity = 1 - smooth((t - 0.55) / 0.45);
    trailOpacity = Math.sin(Math.PI * clamp01(t)) * 0.3;
    trailDown = true;
    glowScale = 1 + 1.4 * eased;
    hover = HOVER * (1 - eased);
    onGround = 1 - smooth(t / 0.3);
    warmth = 1;
  }

  if (pool) {
    const foot = pointOnPath(path, position < FALL[1] ? 0 : position <= CLIMB_END ? climbed : 1);
    pool.setAttribute('transform', `translate(${foot.x.toFixed(1)} ${foot.y.toFixed(1)})`);
    pool.style.opacity = onGround.toFixed(3);
  }
  y -= hover;

  // A small flash as it lands, fading in and out around the landing
  glowScale += 0.8 * Math.max(0, 1 - Math.abs(position - FALL[1]) / 0.05);

  walker.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
  walker.style.opacity = opacity.toFixed(3);
  trail.setAttribute('opacity', trailOpacity.toFixed(3));
  trail.setAttribute('transform', trailDown ? 'rotate(180)' : '');
  glow?.setAttribute('r', (GLOW_RADIUS * glowScale).toFixed(1));
  // Only when it has really changed: each new colour repaints the gradients
  const colour = tint(warmth);
  if (walker.dataset.colour !== colour) {
    walker.dataset.colour = colour;
    walker.ownerSVGElement?.querySelectorAll('[data-tint]').forEach((stop) => stop.setAttribute('stop-color', colour));
  }
}
