/**
 * Which visitors get the 3D orb. Everyone else keeps the CSS glow on the
 * photo, which already tells the story. The 3D scene is skipped when:
 * - the visitor asked for less motion,
 * - data saver is on or the connection is 2G/3G,
 * - the phone is weak (about 2 GB of memory or less, or under 4 cores),
 * - there is no hardware WebGL 2 (three.js needs it; older Safari and
 *   software renderers lack it),
 * - an earlier attempt this visit ran too slowly.
 */
const SLOW_KEY = 'nextgen-orb-slow';

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

function onSlowConnection() {
  const connection = navigator.connection;
  if (!connection) return false;
  return Boolean(connection.saveData) || /(^|-)(2g|3g)$/.test(connection.effectiveType || '');
}

function isWeakDevice() {
  const memory = navigator.deviceMemory;
  const cores = navigator.hardwareConcurrency;
  return (memory !== undefined && memory <= 2) || (cores !== undefined && cores < 4);
}

function hasHardwareWebGL2() {
  try {
    const canvas = document.createElement('canvas');
    // failIfMajorPerformanceCaveat refuses software rendering
    const gl = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function wasTooSlow() {
  try {
    return sessionStorage.getItem(SLOW_KEY) === '1';
  } catch {
    return false;
  }
}

export function rememberTooSlow() {
  try {
    sessionStorage.setItem(SLOW_KEY, '1');
  } catch {
    // Private mode without storage: the check simply runs again next time
  }
}

let cached = null;

export function canShowOrb() {
  if (cached !== null) return cached;
  if (typeof window === 'undefined') return false;
  cached =
    !prefersReducedMotion() && !onSlowConnection() && !isWeakDevice() && !wasTooSlow() && hasHardwareWebGL2();
  return cached;
}

export function forgetOrbSupport() {
  cached = false;
}
