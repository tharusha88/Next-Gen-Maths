import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, transform, useMotionValueEvent, useReducedMotion, useTransform } from 'framer-motion';
import { SUMMIT_REACHED, useStoryPosition, useStoryScroll } from './storyPosition';
import { placeWalker } from './walkerPath';
import { placeStudent } from './studentPath';
import StudentFigure from './StudentFigure';

/**
 * The mountain is drawn from maths: the far ridges are sums of sine waves and
 * the peak is a bell curve, y = e^(−x²). A lit path climbs the near ridge as
 * the story moves on, and the sun rises behind the summit at sunrise.
 * Coordinates are in a 1440 × 640 viewBox, y pointing down.
 */
const W = 1440;
const H = 640;
const SUMMIT_X = 720;

const ridges = {
  far: (x) => 300 - 70 * Math.sin(x / 190 + 0.6) - 35 * Math.cos(x / 83),
  middle: (x) => 405 - 60 * Math.sin(x / 150 + 2.1) - 25 * Math.sin(x / 57),
  near: (x) => H - 540 * Math.exp(-(((x - SUMMIT_X) / 340) ** 2)) - 10 * Math.sin(x / 31),
};

function linePoints(fn, from, to, step = 12) {
  const points = [];
  for (let x = from; x <= to; x += step) points.push(`${x},${fn(x).toFixed(1)}`);
  return points;
}

// A ridge filled down to the bottom edge
function ridgeShape(fn) {
  return `M0,${H} L${linePoints(fn, 0, W).join(' L')} L${W},${H} Z`;
}

const SHAPES = {
  far: ridgeShape(ridges.far),
  middle: ridgeShape(ridges.middle),
  near: ridgeShape(ridges.near),
};

// Each ridge's top edge alone, for the faint light along it
const EDGES = {
  far: `M${linePoints(ridges.far, 0, W).join(' L')}`,
  middle: `M${linePoints(ridges.middle, 0, W).join(' L')}`,
  near: `M${linePoints(ridges.near, 0, W).join(' L')}`,
};

// The climb: up the near ridge's left slope to the summit. It starts at
// x = 240 when the whole mountain is on screen; on a narrow phone, where the
// sides are cropped, it starts just inside the left edge instead, so the
// student and the light are seen from the first step.
const CLIMB_FROM = 240;
const STEP = 8;
function climbPath(fromX) {
  return `M${linePoints((x) => ridges.near(x) - 4, fromX, SUMMIT_X, STEP).join(' L')}`;
}

// The x where the climb starts for a mountain box of this size. The SVG
// covers the box (slice), centred, so a narrow box crops both sides.
function climbStartFor(width, height) {
  if (!width || !height) return CLIMB_FROM;
  const scale = Math.max(width / W, height / H);
  const visibleLeft = SUMMIT_X - width / scale / 2;
  const wanted = Math.max(CLIMB_FROM, visibleLeft + 50);
  // Snap to the step so the path still ends exactly on the summit
  return Math.min(SUMMIT_X - 80, CLIMB_FROM + Math.ceil((wanted - CLIMB_FROM) / STEP) * STEP);
}

// At sunrise the mountain sinks until the summit rests low on the screen,
// leaving the sky above it clear for the chapter's dark words: dark words
// over the dark mountain can't be read. The SVG covers its box, so on a wide
// screen it is drawn far taller than the box and the summit sits much higher
// than on a phone; the sink is worked out in pixels for each screen.
function sinkFor(width, height, screenHeight) {
  if (!width || !height || !screenHeight) return null;
  const scale = Math.max(width / W, height / H);
  const summitInBox = height - H * scale + ridges.near(SUMMIT_X) * scale;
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
  const { climb, sinking } = useStoryScroll();
  const reduceMotion = useReducedMotion();
  const boxRef = useRef(null);
  const climbRef = useRef(null);
  const walkerRef = useRef(null);
  const studentRef = useRef(null);
  const trailRef = useRef(null);

  const [climbFrom, setClimbFrom] = useState(CLIMB_FROM);
  const [sink, setSink] = useState(null);
  const climbD = useMemo(() => climbPath(climbFrom), [climbFrom]);
  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const measure = () => {
      const screenHeight = box.parentElement?.clientHeight || window.innerHeight;
      setClimbFrom(climbStartFor(box.clientWidth, box.clientHeight));
      setSink(sinkFor(box.clientWidth, box.clientHeight, screenHeight));
    };
    measure();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const watcher = new ResizeObserver(measure);
    watcher.observe(box);
    return () => watcher.disconnect();
  }, []);

  const farScale = useTransform(position, PULL_BACK, reduceMotion ? [1, 1] : [DEPTH.far, 1]);
  const middleScale = useTransform(position, PULL_BACK, reduceMotion ? [1, 1] : [DEPTH.middle, 1]);
  const nearScale = useTransform(position, PULL_BACK, reduceMotion ? [1, 1] : [DEPTH.near, 1]);
  const labelOpacity = useTransform(position, [0.7, 1], [0, 1]);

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
      climbed,
      sunY: reduceMotion ? -20 : sunYAt(value),
      summitX: SUMMIT_X,
    });
    placeStudent(value, { path, student: studentRef.current, climbed });
  };
  useMotionValueEvent(position, 'change', place);
  useMotionValueEvent(climb, 'change', place);
  // Place them again when the path itself changes (a phone turned sideways)
  useEffect(() => place(), [climbD]);

  return (
    <motion.div
      ref={boxRef}
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-[52vh] sm:h-[60vh] will-change-transform"
      style={{ y, opacity }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <radialGradient id="story-sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fffbea" />
            <stop offset="30%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="story-walker" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop data-tint offset="35%" stopColor="#a5f3fc" stopOpacity="0.55" />
            <stop data-tint offset="100%" stopColor="#a5f3fc" stopOpacity="0" />
          </radialGradient>
          {/* In the light's own units: a straight line has no width for the gradient to stretch over */}
          <linearGradient id="story-trail" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-90" y2="0">
            <stop offset="0%" stopColor="#a5f3fc" stopOpacity="0" />
            <stop offset="100%" stopColor="#e0faff" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="story-climb" x1="0" x2="1" y1="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        {/* The sun, behind every ridge */}
        <motion.g style={{ y: sunY, opacity: sunOpacity }}>
          <circle cx={SUMMIT_X} cy="0" r="330" fill="url(#story-sun)" opacity="0.45" />
          <circle cx={SUMMIT_X} cy="0" r="120" fill="url(#story-sun)" />
        </motion.g>

        {/* Graph-paper axes, faint, so the ridges read as plotted curves */}
        <g stroke="#e2e8f0" strokeOpacity="0.12" strokeWidth="1.5">
          <line x1="0" x2={W} y1={H - 24} y2={H - 24} />
          <line x1="64" x2="64" y1="140" y2={H} />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1={64 + i * 120} x2={64 + i * 120} y1={H - 32} y2={H - 16} />
          ))}
        </g>

        {/* Each ridge scales from its bottom centre for the pull-back */}
        <motion.g style={{ scale: farScale, originX: 0.5, originY: 1 }}>
          <path d={SHAPES.far} fill="#18234f" fillOpacity="0.7" />
          <path d={EDGES.far} fill="none" stroke="#a5b4fc" strokeOpacity="0.22" strokeWidth="1.5" />
        </motion.g>
        <motion.g style={{ scale: middleScale, originX: 0.5, originY: 1 }}>
          <path d={SHAPES.middle} fill="#0e1738" fillOpacity="0.88" />
          <path d={EDGES.middle} fill="none" stroke="#a5b4fc" strokeOpacity="0.26" strokeWidth="1.5" />
        </motion.g>

        <motion.g
          className="font-math"
          fill="#e2e8f0"
          fillOpacity="0.3"
          fontSize="26"
          fontStyle="italic"
          style={{ opacity: labelOpacity }}
        >
          <text x="1150" y="205">y = sin x</text>
          <text x="905" y="170">
            y = e
            <tspan dy="-12" fontSize="18">−x²</tspan>
          </text>
        </motion.g>

        {/* The near ridge carries the path, the light and the student, so they
            all move together in the pull-back */}
        <motion.g style={{ scale: nearScale, originX: 0.5, originY: 1 }}>
          <path d={SHAPES.near} fill="#060a1c" fillOpacity="0.97" />
          <path d={EDGES.near} fill="none" stroke="#c7d2fe" strokeOpacity="0.32" strokeWidth="2" />

          {/* The lit path and its glow */}
          <motion.path
            d={climbD}
            fill="none"
            stroke="url(#story-climb)"
            strokeOpacity="0.35"
            strokeWidth="14"
            strokeLinecap="round"
            style={{ pathLength: climb, opacity: climbShown }}
          />
          <motion.path
            ref={climbRef}
            d={climbD}
            fill="none"
            stroke="url(#story-climb)"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ pathLength: climb, opacity: climbShown }}
          />
          <StudentFigure ref={studentRef} />
          <g ref={walkerRef} style={{ opacity: 0 }}>
            <line ref={trailRef} x1="0" y1="-90" x2="0" y2="0" stroke="url(#story-trail)" strokeWidth="5" strokeLinecap="round" opacity="0" />
            <circle data-glow r="30" fill="url(#story-walker)" />
            <circle r="6.5" fill="#ffffff" />
          </g>
        </motion.g>
      </svg>
    </motion.div>
  );
}
