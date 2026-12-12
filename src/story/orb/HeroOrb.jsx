import React, { useEffect, useRef, useState } from 'react';
import { canShowOrb, forgetOrbSupport, rememberTooSlow } from './orbSupport';

/**
 * The light in Sir's hands. Everyone first sees the CSS glow breathing on the
 * orb in the photo. On devices that can run it, the 3D scene (three.js, about
 * 140 KB gzipped) loads once the hero has appeared and the browser is idle.
 * It draws hidden for about a second while its frame rate is checked, then
 * fades in over the photo while the glow fades out. If it runs too slowly it
 * is removed unseen; if it fails later, the glow fades back first.
 */
function whenIdle(callback) {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(callback, { timeout: 2500 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(callback, 1200);
  return () => window.clearTimeout(id);
}

const FADE_MS = 700;

export default function HeroOrb({ active }) {
  const holderRef = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!active || !canShowOrb()) return undefined;
    let scene = null;
    let cancelled = false;
    let removeTimer = 0;

    const giveUp = (reason) => {
      if (reason === 'slow') rememberTooSlow();
      forgetOrbSupport();
      setLive(false);
      // Remove the canvas once the glow has faded back in
      removeTimer = window.setTimeout(() => {
        scene?.dispose();
        scene = null;
      }, FADE_MS);
    };

    const cancelIdle = whenIdle(() => {
      import('./orbScene')
        .then(({ createOrbScene }) => {
          if (cancelled || !holderRef.current) return;
          try {
            scene = createOrbScene(holderRef.current, { onReady: () => setLive(true), onFail: giveUp });
          } catch {
            giveUp('no-webgl');
          }
        })
        .catch(() => giveUp('load-failed'));
    });

    return () => {
      cancelled = true;
      cancelIdle();
      window.clearTimeout(removeTimer);
      scene?.dispose();
      scene = null;
    };
  }, [active]);

  return (
    <>
      {/* The CSS glow. Its wrapper fades, since the glow's own breathing
          animation sets its opacity. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{ opacity: live ? 0 : 1 }}
      >
        <span className="story-orb-glow absolute left-[29%] top-[62%] aspect-square w-[58%] rounded-full mix-blend-screen" />
      </span>
      <div
        ref={holderRef}
        aria-hidden="true"
        className="story-photo-fade pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{ opacity: live ? 1 : 0 }}
      />
    </>
  );
}
