import { STUDENT_FRAMES, showStudentFrame } from './StudentFigure';

/**
 * Where the student is for a given story position (see StudentFigure.jsx):
 * - up to 1.2: standing at the foot of the path, facing the mountain, while
 *   "I can't" is read; the light then lands at their feet
 * - 1.2 → 3.9: following the light up the path, a few steps behind it. Each
 *   bit of path is one frame of the walk, so the feet never slide; when the
 *   scrolling stops they stand and wait
 * - 3.9 → 4.0: the last steps to the summit as the light rises into the sun
 * - from 4.0: on the summit, arms raised: "Now I understand"
 * Returns how high up the picture the feet are.
 * The figure is moonlit at night and turns into a near silhouette as the sky
 * turns gold behind it.
 */
const CLIMB_START = 1.2;
const CLIMB_END = 3.9;
const ARRIVE = 4.0;
const LAG = 30;
const FRAME_STEP = 4.4; // path units walked for each frame
const REST_MS = 240;

let restTimer = 0;

function clamp01(x) {
  return Math.min(1, Math.max(0, x));
}

function smooth(x) {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
}

export function placeStudent(position, { path, student, climbed }) {
  if (!path || !student || !path.getTotalLength) return undefined;
  const total = path.getTotalLength();

  let along;
  if (position <= CLIMB_END) {
    along = Math.max(0, total * climbed - LAG);
  } else {
    along = total - LAG * (1 - smooth((position - CLIMB_END) / (ARRIVE - CLIMB_END)));
  }
  along = Math.min(total, Math.max(0, along));

  const point = path.getPointAtLength(along);
  const walking = position > CLIMB_START && position < ARRIVE && along > 0;
  student.setAttribute('transform', `translate(${point.x.toFixed(1)} ${point.y.toFixed(1)})`);

  window.clearTimeout(restTimer);
  if (position >= ARRIVE) {
    showStudentFrame(student, STUDENT_FRAMES.cheer);
  } else if (walking) {
    showStudentFrame(student, Math.floor(along / FRAME_STEP) % STUDENT_FRAMES.walk);
    restTimer = window.setTimeout(() => showStudentFrame(student, STUDENT_FRAMES.stand), REST_MS);
  } else {
    showStudentFrame(student, STUDENT_FRAMES.stand);
  }

  const dawn = smooth((position - 3.4) / 0.55);
  student.querySelector('[data-look="dawn"]')?.setAttribute('opacity', dawn.toFixed(3));
  student.style.opacity = '1';
  return point.y;
}
