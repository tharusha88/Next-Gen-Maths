/**
 * Where the student is for a given story position (see StudentFigure.jsx):
 * - up to 1.2: standing at the foot of the path, facing the mountain, while
 *   "I can't" is read; the light then lands at their feet
 * - 1.2 → 3.9: following the light up the path, a few steps behind it, with
 *   a small bob for each step
 * - 3.9 → 4.0: the last steps to the summit as the light rises into the sun
 * - from 4.0: on the summit, arms raised: "Now I understand"
 * The figure is pale at night and turns into a dark silhouette as the sky
 * turns gold behind it.
 */
const CLIMB_START = 1.2;
const CLIMB_END = 3.9;
const ARRIVE = 4.0;
const LAG = 30;
const NIGHT = [219, 234, 254];
const SUNRISE = [28, 15, 6];

function clamp01(x) {
  return Math.min(1, Math.max(0, x));
}

function smooth(x) {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
}

function mix(from, to, amount) {
  const channel = (i) => Math.round(from[i] + (to[i] - from[i]) * amount);
  return `rgb(${channel(0)}, ${channel(1)}, ${channel(2)})`;
}

export function placeStudent(position, { path, student, climbed }) {
  if (!path || !student || !path.getTotalLength) return;
  const total = path.getTotalLength();

  let along;
  if (position <= CLIMB_END) {
    along = Math.max(0, total * climbed - LAG);
  } else {
    along = total - LAG * (1 - smooth((position - CLIMB_END) / (ARRIVE - CLIMB_END)));
  }
  along = Math.min(total, Math.max(0, along));

  const point = path.getPointAtLength(along);
  const walking = position > CLIMB_START && position < ARRIVE;
  const bob = walking ? -1.4 * Math.abs(Math.sin(along / 5)) : 0;
  student.setAttribute('transform', `translate(${point.x.toFixed(1)} ${(point.y + bob).toFixed(1)})`);

  const cheering = position >= ARRIVE;
  const stand = student.querySelector('[data-pose="stand"]');
  const cheer = student.querySelector('[data-pose="cheer"]');
  if (stand) stand.style.display = cheering ? 'none' : '';
  if (cheer) cheer.style.display = cheering ? '' : 'none';

  student.style.color = mix(NIGHT, SUNRISE, smooth((position - 3.4) / 0.55));
  student.style.opacity = '1';
}
