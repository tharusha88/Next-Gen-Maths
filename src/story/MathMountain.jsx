import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, transform, useMotionValueEvent, useReducedMotion, useTransform } from 'framer-motion';
import { SUMMIT_REACHED, useStoryPosition, useStoryScroll } from './storyPosition';
import { placeWalker } from './walkerPath';
import { placeStudent } from './studentPath';
import StudentFigure from './StudentFigure';
import RidgeLayer from './scene/RidgeLayer';
import Sun from './scene/Sun';
import { useLaterScenes } from './scene/sceneImages';
import { skylineAt } from './scene/skyline';

/**
 * The mountain the student climbs, with two ridges of misty hills behind it:
 * terrain shaped by simulated erosion and rendered at night and at dawn (see
 * tools/scenery/). A worn path follows the near mountain's real skyline; its
 * lamps come on as the light passes, and the sun rises behind the summit.
 * Coordinates are in the pictures' own 1440 × 640 units, y pointing down.
 */
const W = 1440;
const H = 640;
const SUMMIT_X = 720;

// Feet and lamps sit just below the skyline, on the ground rather than its edge
const groundAt = (x) => skylineAt(x) + 3;

function linePoints(fn, from, to, step = 12) {
  const points = [];
  for (let x = from; x <= to; x += step) points.push(`${x},${fn(x).toFixed(1)}`);
  return points;
}

// The ground below the skyline, so the light on it never spills into the sky
const GROUND = `M0,${H} L${linePoints(skylineAt, 0, W, 8).join(' L')} L${W},${H} Z`;

// The climb: up the near ridge's left slope to the summit. It starts at
// x = 240 when the whole mountain is on screen; on a narrow phone, where the
// sides are cropped, it starts just inside the left edge instead, so the
// student and the light are seen from the first step.
const CLIMB_FROM = 240;
const STEP = 8;
function climbPath(fromX) {
  return `M${linePoints(groundAt, fromX, SUMMIT_X, STEP).join(' L')}`;
}

// The pictures cover the box, centred and resting on its bottom edge, so a
// narrow box crops both sides: the size of one picture unit in pixels
const unitFor = (width, height) => Math.max(width / W, height / H);

// The x where the climb starts for a mountain box of this size
function climbStartFor(width, height) {
  if (!width || !height) return CLIMB_FROM;
  const scale = unitFor(width, height);
  const visibleLeft = SUMMIT_X - width / scale / 2;
  const wanted = Math.max(CLIMB_FROM, visibleLeft + 50);
  // Snap to the step so the path still ends exactly on the summit
  return Math.min(SUMMIT_X - 80, CLIMB_FROM + Math.ceil((wanted - CLIMB_FROM) / STEP) * STEP);
}

// At sunrise the mountain sinks until the summit rests low on the screen,
// leaving the sky above it clear for the chapter's dark words: dark words
// over the dark mountain can't be read. The picture covers its box, so on a wide
// screen it is drawn far taller than the box and the summit sits much higher
// than on a phone; the sink is worked out in pixels for each screen.
function sinkFor(width, height, screenHeight) {
  if (!width || !height || !screenHeight) return null;
  const scale = unitFor(width, height);
  const summitInBox = height - H * scale + skylineAt(SUMMIT_X) * scale;
  const summitOnScreen = screenHeight - height + summitInBox;
  const rest = screenHeight * (screenHeight < 720 ? 0.9 : 0.86);
  const sunrise = Math.max(height * 0.5, rest - summitOnScreen);
  // At base camp it sinks a little further, to distant hills
  return { box: height, sunrise, camp: Math.max(sunrise, height * 0.6) };
}

// Story positions for the rise and the sink: hidden below the screen in
// chapter 1, risen for chapters 2–4, sunk by the time the student reaches the
// summit, then a little lower at base camp
const SINK_AT = [0, 0.95, 3.2, SUMMIT_REACHED - 0.05, 4, 5];
function sinkSteps(sink, reduceMotion) {
  if (!sink) {
    return reduceMotion
      ? ['18%', '18%', '18%', '50%', '50%', '60%']
      : ['100%', '0%', '0%', '50%', '50%', '60%'];
  }
  const { box, sunrise, camp } = sink;
  const start = reduceMotion ? [box * 0.18, box * 0.18, box * 0.18] : [box, 0, 0];
  return [...start, sunrise, sunrise, camp];
}

// The pull-back at "I can't": each ridge starts closer (larger) and settles
// as the mountain rises, the nearest moving most, like a camera pulling back
const DEPTH = { far: 1.2, middle: 1.45, near: 1.9 };
const PULL_BACK = [0.15, 1];

// Room kept clear above the student's feet, in picture units: the figure and
// the light it follows
const CLIMBER_ROOM = 60;

// The sun's height by story position. The plain function gives the climber's
// light the same value on the same frame (a useTransform value only updates
// on the next frame).
const SUN_STEPS = [
  [3, 4],
  [520, -20],
];
const sunYAt = transform(...SUN_STEPS);

export default function MathMountain() {
  const position = useStoryPosition();
  const { climb, sinking, climbTop } = useStoryScroll();
  const reduceMotion = useReducedMotion();
  const boxRef = useRef(null);
  const climbRef = useRef(null);
  const walkerRef = useRef(null);
  const studentRef = useRef(null);
  const feetRef = useRef(undefined);
  const trailRef = useRef(null);
  const lampsRef = useRef(null);
  const poolRef = useRef(null);
  const later = useLaterScenes(position);

  const [climbFrom, setClimbFrom] = useState(CLIMB_FROM);
  const [sink, setSink] = useState(null);
  const [box, setBox] = useState({ width: 0, height: 0, screenHeight: 0 });
  const climbD = useMemo(() => climbPath(climbFrom), [climbFrom]);
  useLayoutEffect(() => {
    const holder = boxRef.current;
    if (!holder) return undefined;
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = holder;
      const screenHeight = holder.parentElement?.clientHeight || window.innerHeight;
      setBox((old) =>
        old.width === width && old.height === height && old.screenHeight === screenHeight
          ? old
          : { width, height, screenHeight }
      );
      setClimbFrom(climbStartFor(width, height));
      setSink(sinkFor(width, height, screenHeight));
    };
    measure();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const watcher = new ResizeObserver(measure);
    watcher.observe(holder);
    return () => watcher.disconnect();
  }, []);

  const farScale = useTransform(position, PULL_BACK, reduceMotion ? [1, 1] : [DEPTH.far, 1]);
  const middleScale = useTransform(position, PULL_BACK, reduceMotion ? [1, 1] : [DEPTH.middle, 1]);
  const nearScale = useTransform(position, PULL_BACK, reduceMotion ? [1, 1] : [DEPTH.near, 1]);

  // The rise and base camp follow the story position; the sink before sunrise
  // follows the scroll, so it is stretched over a whole screen
  const sinkPosition = useTransform([position, sinking], ([story, sunk]) => {
    // Reduced motion: no drifting with the scroll, only one step to each rest
    if (reduceMotion) return story >= 4.5 ? 5 : story >= 3.5 ? 4 : 1;
    if (story >= 4) return story;
    return sunk > 0 ? 3.2 + (SUMMIT_REACHED - 0.05 - 3.2) * sunk : Math.min(story, 3.2);
  });
  const y = useTransform(sinkPosition, SINK_AT, sinkSteps(sink, reduceMotion));
  const opacity = useTransform(position, [0, 0.6, 4.4, 5], [0, 1, 1, 0.55]);
  // A zero-length line with round ends still draws a dot: hide it until it grows
  const climbShown = useTransform(climb, [0, 0.01], [0, 1]);
  const sunY = useTransform(position, SUN_STEPS[0], reduceMotion ? [-20, -20] : SUN_STEPS[1]);
  const sunOpacity = useTransform(position, [3, 3.5, 4.5, 5], [0, 1, 1, 0]);
  // Its glare spills over the summit only once the sun has cleared it
  const glareOpacity = useTransform(position, [3.72, 3.9, 4.5, 5], [0, 1, 1, 0]);
  // Dawn light on the ridges: a hint of it before the climb, all of it by the
  // summit, and back to cool shade under the morning sky
  const dawn = useTransform(position, [2, 3, 3.9, 4.4, 5], [0, 0.22, 1, 1, 0]);
  // Phones: gone by base camp, where cards cover it, so its two wide layers are
  // freed and the page can rest
  const small = box.width < 768;
  const mist = useTransform(position, [0.5, 1, 3, 4, 5], [0, 0.2, 0.26, 0.5, small ? 0 : 0.2]);
  const mistShown = useTransform(mist, (amount) => (amount > 0 ? 'visible' : 'hidden'));
  const drifting = useTransform(mist, (amount) => (amount > 0 ? 'running' : 'paused'));
  const mistStyle = { opacity: mist, visibility: mistShown, animationPlayState: drifting };
  const lampGlow = useTransform(position, [3.4, 4], [1, 0.35]);

  // The light from Sir's hands falls to the foot of the path after "I can't",
  // climbs with the student, then rises into the sun; the student follows it
  const place = () => {
    const value = position.get();
    const climbed = climb.get();
    const path = climbRef.current;
    placeWalker(value, {
      path,
      walker: walkerRef.current,
      trail: trailRef.current,
      lamps: lampsRef.current,
      pool: poolRef.current,
      climbed,
      sunY: reduceMotion ? -20 : sunYAt(value),
      summitX: SUMMIT_X,
    });
    feetRef.current = placeStudent(value, { path, student: studentRef.current, climbed });
    measureClimbTop();
  };
  // The picture rests on the bottom of the screen, lowered by y. Also run when y
  // changes: that is a frame after the story position, so a jump down the page
  // (a link in the nav) would otherwise leave the height from before it.
  const measureClimbTop = () => {
    if (feetRef.current === undefined) return;
    const lowered = typeof y.get() === 'number' ? y.get() : 0;
    climbTop.set(box.screenHeight - (H - feetRef.current + CLIMBER_ROOM) * unit + lowered);
  };
  useMotionValueEvent(position, 'change', place);
  useMotionValueEvent(climb, 'change', place);
  useMotionValueEvent(y, 'change', measureClimbTop);
  // Place them again when the path itself changes (a phone turned sideways)
  useEffect(() => place(), [climbD, box]);

  const unit = unitFor(box.width, box.height);
  const ridge = { dawn, small, later };

  return (
    <motion.div
      ref={boxRef}
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-[52vh] sm:h-[60vh] will-change-transform"
      style={{ y, opacity }}
    >
      {unit > 0 && (
        <div
          className="absolute bottom-0"
          style={{ width: W * unit, height: H * unit, left: (box.width - W * unit) / 2 }}
        >
          <Sun part="sky" x={SUMMIT_X} y={sunY} unit={unit} opacity={sunOpacity} />
          <RidgeLayer ridge="far" scale={farScale} {...ridge} />
          <motion.div className="story-mist story-mist-far" style={mistStyle} />
          <RidgeLayer ridge="middle" scale={middleScale} {...ridge} />
          <motion.div className="story-mist story-mist-near" style={mistStyle} />

          {/* The near ridge carries the path, the light and the student, so
              they all move together in the pull-back */}
          <RidgeLayer ridge="near" scale={nearScale} {...ridge}>
            <svg viewBox={`0 0 ${W} ${H}`} className="story-ridge-path absolute inset-0 h-full w-full overflow-visible">
              <defs>
                <radialGradient id="story-walker" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop data-tint offset="12%" stopColor="#a5f3fc" stopOpacity="0.6" />
                  <stop data-tint offset="40%" stopColor="#a5f3fc" stopOpacity="0.16" />
                  <stop data-tint offset="100%" stopColor="#a5f3fc" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="story-pool" cx="50%" cy="50%" r="50%">
                  <stop data-tint offset="0%" stopColor="#a5f3fc" stopOpacity="0.42" />
                  <stop data-tint offset="35%" stopColor="#a5f3fc" stopOpacity="0.14" />
                  <stop data-tint offset="100%" stopColor="#a5f3fc" stopOpacity="0" />
                </radialGradient>
                {/* In the light's own units: a straight line has no width for the gradient to stretch over */}
                <linearGradient id="story-trail" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-90" y2="0">
                  <stop offset="0%" stopColor="#a5f3fc" stopOpacity="0" />
                  <stop offset="100%" stopColor="#e0faff" stopOpacity="0.8" />
                </linearGradient>
                <clipPath id="story-ground">
                  <path d={GROUND} />
                </clipPath>
                <clipPath id="story-lamps">
                  <rect ref={lampsRef} x="0" y="-60" width="0" height={H + 60} />
                </clipPath>
              </defs>

              {/* The worn path, faintly lit behind the student */}
              <motion.path
                ref={climbRef}
                d={climbD}
                fill="none"
                stroke="#ffd9a0"
                strokeOpacity="0.28"
                strokeWidth="1.6"
                strokeLinecap="round"
                style={{ pathLength: climb, opacity: climbShown }}
              />
              {/* Its lamps: a dot every few steps, each with a soft halo */}
              <motion.g
                clipPath="url(#story-lamps)"
                fill="none"
                stroke="#ffc878"
                strokeLinecap="round"
                strokeDasharray="0.01 27"
                style={{ opacity: lampGlow }}
              >
                <path d={climbD} strokeWidth="17" strokeOpacity="0.07" />
                <path d={climbD} strokeWidth="9" strokeOpacity="0.14" />
                <path d={climbD} strokeWidth="4.6" strokeOpacity="0.4" />
                <path d={climbD} strokeWidth="2.2" stroke="#fff3d6" />
              </motion.g>

              <g clipPath="url(#story-ground)">
                <circle ref={poolRef} r="120" fill="url(#story-pool)" style={{ opacity: 0 }} />
              </g>
              <StudentFigure ref={studentRef} />
              <g ref={walkerRef} style={{ opacity: 0 }}>
                <line ref={trailRef} x1="0" y1="-90" x2="0" y2="0" stroke="url(#story-trail)" strokeWidth="2.4" strokeLinecap="round" opacity="0" />
                <circle data-glow r="34" fill="url(#story-walker)" />
                <circle r="3" fill="#ffffff" />
              </g>
            </svg>
          </RidgeLayer>
          <Sun part="glare" x={SUMMIT_X} y={sunY} unit={unit} opacity={glareOpacity} />
        </div>
      )}
    </motion.div>
  );
}
