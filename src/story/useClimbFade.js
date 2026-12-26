import { useCallback, useEffect, useRef } from 'react';
import { useMotionValueEvent } from 'framer-motion';
import { useStoryScroll } from './storyPosition';

/**
 * Keeps the student in sight behind a photo that scrolls over the mountain.
 * Give the returned ref to the box around the photo: it sets --climb there, how
 * far down that box the student's head is, and .story-photo-rise (story.css)
 * clears the photo from there down. A photo that ends above the student stays
 * whole.
 */
export function useClimbFade() {
  const { climbTop } = useStoryScroll();
  const boxRef = useRef(null);
  const frame = useRef(0);

  const update = useCallback(() => {
    frame.current = 0;
    const box = boxRef.current;
    if (!box) return;
    // Measured, not worked out from the scroll: on wide screens the box is sticky
    const { top, bottom } = box.getBoundingClientRect();
    if (bottom < 0 || top > window.innerHeight) return;
    box.style.setProperty('--climb', `${Math.round(climbTop.get() - top)}px`);
  }, [climbTop]);

  const schedule = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(update);
  }, [update]);

  useMotionValueEvent(climbTop, 'change', schedule);
  useEffect(() => {
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [schedule]);

  return boxRef;
}
