import { createContext, useContext, useEffect, useMemo } from 'react';
import { useMotionValue } from 'framer-motion';

/**
 * The story's position as one number: 0 while chapter 1 fills the screen,
 * 1 for chapter 2, … 5 for base camp. It holds still while a chapter is read
 * and moves to the next number as a chapter boundary crosses the middle of
 * the screen, so the sky only changes between chapters, never under text
 * someone is reading.
 *
 * The climb and the mountain's sink are the exception: they follow the scroll
 * distance itself (useStoryScroll), so the student keeps walking while a
 * chapter is read and the mountain goes down gently.
 *
 * Chapters are the elements marked data-chapter, in page order.
 */
export const StoryPositionContext = createContext(null);

export function useStoryPosition() {
  return useContext(StoryPositionContext);
}

export const StoryScrollContext = createContext(null);

// { climb, sinking }: both run 0 → 1 with the scroll. climbTop: how far down the
// screen the student's head is, in pixels (MathMountain sets it)
export function useStoryScroll() {
  return useContext(StoryScrollContext);
}

// The student stands on the summit (the end of chapter 4's climb). The
// sunrise chapter's big line waits for this moment.
export const SUMMIT_REACHED = 3.9;

// How much of the screen height one change of sky takes to scroll through
const BAND = 0.5;

// The climb starts where the story position would reach this
const CLIMB_FROM_POSITION = 1.2;

// How many screens before the sunrise chapter the mountain starts to sink
const SINK_SCREENS = 1;

function smoothstep(t) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

// The scroll probe at which the story position reaches `value`
// (the inverse of the smoothstep between two chapters)
function probeAt(value, boundaries, half) {
  const index = Math.floor(value);
  const t = 0.5 - Math.sin(Math.asin(1 - 2 * (value - index)) / 3);
  return boundaries[index] - half + t * 2 * half;
}

function progress(x, from, to) {
  return Math.min(1, Math.max(0, (x - from) / (to - from)));
}

export function useStoryPositionSource() {
  const position = useMotionValue(0);
  const climb = useMotionValue(0);
  const sinking = useMotionValue(0);
  const climbTop = useMotionValue(0);

  useEffect(() => {
    let boundaries = [];
    let frame = 0;

    const update = () => {
      frame = 0;
      // Not window.innerHeight: on phones that changes as the address bar slides
      // away, which would nudge the sky and the climb in the middle of a scroll
      const viewport = document.documentElement.clientHeight;
      const probe = window.scrollY + viewport / 2;
      const half = (viewport * BAND) / 2;
      let next = 0;
      for (const y of boundaries) {
        next += smoothstep((probe - (y - half)) / (2 * half));
      }
      position.set(next);

      // Four boundaries reach the sunrise chapter, where the summit is
      if (boundaries.length < 4) return;
      const summit = probeAt(SUMMIT_REACHED, boundaries, half);
      climb.set(progress(probe, probeAt(CLIMB_FROM_POSITION, boundaries, half), summit));
      sinking.set(smoothstep(progress(probe, boundaries[3] - SINK_SCREENS * viewport, summit)));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Chapter tops as page offsets; re-measured whenever the page height
    // changes (fonts and photos loading, the language switching)
    const measure = () => {
      const chapters = Array.from(document.querySelectorAll('[data-chapter]'));
      boundaries = chapters.slice(1).map((el) => el.getBoundingClientRect().top + window.scrollY);
      update();
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    let observer;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measure);
      observer.observe(document.body);
    }

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [position, climb, sinking]);

  const scroll = useMemo(() => ({ climb, sinking, climbTop }), [climb, sinking, climbTop]);
  return { position, scroll };
}
