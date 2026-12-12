/** Small helpers for the orb scene: easing, a frame-rate check and tilt input. */

export function smoothstep(from, to, value) {
  const x = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return x * x * (3 - 2 * x);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Watches the first second or so of drawing, while the canvas is still
 * hidden. add() returns 'slow' once if the median frame takes longer than
 * 42 ms (under ~24 frames a second): the photo's glow stays. It returns
 * 'fine' once otherwise, and the scene fades in. Until then it returns null.
 */
export function createWatchdog({ skip = 10, samples = 60, limitMs = 42 } = {}) {
  const times = [];
  let seen = 0;
  let decided = false;
  return {
    add(frameMs) {
      if (decided) return null;
      seen += 1;
      // A long gap is a tab switch or a scroll jank spike, not the scene
      if (seen <= skip || frameMs > 250) return null;
      times.push(frameMs);
      if (times.length < samples) return null;
      decided = true;
      times.sort((a, b) => a - b);
      return times[Math.floor(times.length / 2)] > limitMs ? 'slow' : 'fine';
    },
  };
}

/**
 * Where the scene should lean: towards the mouse on computers, and with the
 * phone's tilt on Android. iPhones ask permission for motion data, which a
 * landing page should not do, so they get the gentle idle sway only.
 * update() eases the lean towards its target and returns it, in radians.
 */
export function followPointerAndTilt() {
  const target = { x: 0, y: 0 };
  const tilt = { x: 0, y: 0 };

  const onPointer = (event) => {
    if (event.pointerType === 'touch') return;
    target.x = (event.clientY / window.innerHeight - 0.5) * 0.5;
    target.y = (event.clientX / window.innerWidth - 0.5) * 0.7;
  };

  const onOrientation = (event) => {
    if (event.beta == null || event.gamma == null) return;
    // A phone is usually held about 45° from flat
    target.x = clamp((event.beta - 45) / 40, -1, 1) * 0.3;
    target.y = clamp(event.gamma / 35, -1, 1) * 0.4;
  };

  window.addEventListener('pointermove', onPointer, { passive: true });
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const Orientation = window.DeviceOrientationEvent;
  const useTilt = coarse && Orientation && typeof Orientation.requestPermission !== 'function';
  if (useTilt) window.addEventListener('deviceorientation', onOrientation, { passive: true });

  return {
    update(delta) {
      const ease = 1 - Math.exp(-delta * 3.5);
      tilt.x += (target.x - tilt.x) * ease;
      tilt.y += (target.y - tilt.y) * ease;
      return tilt;
    },
    dispose() {
      window.removeEventListener('pointermove', onPointer);
      if (useTilt) window.removeEventListener('deviceorientation', onOrientation);
    },
  };
}
