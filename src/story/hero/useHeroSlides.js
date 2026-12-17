import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

// How long a change takes from the first movement to the last
export const SLIDE_SECONDS = 1.7;
const STAY_MS = 8000;
const SWIPE_PX = 50;

/**
 * Which hero screen is showing, and when it changes. Screens move on by
 * themselves and come in from the right; on a touch screen they follow the
 * finger's direction. They hold still while the visitor has paused them, is on
 * a link or button, has scrolled away or is in another tab, and always for
 * people who ask for reduced motion (the buttons still work). The section needs
 * touch-action: pan-y, or a swipe right is also the browser's "go back".
 * `loaded` is how many screens, from the first, have their pictures: the rest
 * are passed over until they do.
 */
export function useHeroSlides({ count, loaded = count, ready }) {
  const sectionRef = useRef(null);
  const touch = useRef(null);
  const movedAt = useRef(0);
  const reduceMotion = useReducedMotion();
  // `from` is the side the new screen comes from: -1 left, 1 right
  const [slide, setSlide] = useState({ index: 0, previous: null, from: 1 });
  const [paused, setPaused] = useState(false);
  const [busy, setBusy] = useState(false);
  const [onScreen, setOnScreen] = useState(true);

  const show = useCallback((index, from = 1) => {
    // Let a change finish before the next one starts
    const now = performance.now();
    if (now - movedAt.current < SLIDE_SECONDS * 1000) return;
    setSlide((current) => {
      if (current.index === index) return current;
      movedAt.current = now;
      return { index, previous: current.index, from };
    });
  }, []);

  useEffect(() => {
    let inView = true;
    const update = () => setOnScreen(inView && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      // Counts as scrolled away once it has left the lower half of the window
      { rootMargin: '-50% 0px 0px 0px' },
    );
    observer.observe(sectionRef.current);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  const playing = ready && onScreen && !paused && !busy && !reduceMotion;
  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setTimeout(() => show((slide.index + 1) % loaded), STAY_MS);
    return () => window.clearTimeout(timer);
  }, [playing, slide.index, loaded, show]);

  const handlers = {
    onPointerOver: (e) => e.pointerType === 'mouse' && setBusy(Boolean(e.target.closest('a, button'))),
    onPointerLeave: () => setBusy(false),
    onFocus: (e) => e.target.matches(':focus-visible') && setBusy(true),
    onBlur: () => setBusy(false),
    onTouchStart: (e) => {
      touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    },
    onTouchEnd: (e) => {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX - touch.current.x;
      const dy = e.changedTouches[0].clientY - touch.current.y;
      touch.current = null;
      if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
      const step = dx > 0 ? -1 : 1;
      show((slide.index + step + count) % count, step);
    },
  };

  return { sectionRef, slide, show, onScreen, paused, setPaused, canPlay: !reduceMotion, handlers };
}
