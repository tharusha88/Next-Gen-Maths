import { useCallback, useEffect, useRef, useState } from 'react';

// How far one way the visitor scrolls before the trail hides or comes back
const TURN = 12;
// A tapped chapter scrolls the page down by itself, and the trail stays out
// until that ends. Browsers without "scrollend": until it was still this long.
const STILL_MS = 1200;

/**
 * What the top bar needs from the scroll: whether the page has left
 * the top, whether the trail is tucked away (reading on) or out (scrolling
 * back up), and which chapter is being read. Only the two-row bar of phones
 * and tablets tucks its trail away (topBar.css).
 */
export default function useTopBar(links) {
  const [state, setState] = useState({ scrolled: false, tucked: false, activeHref: null });
  const held = useRef(false);
  const stillTimer = useRef(0);
  const hrefs = links.map((link) => link.href).join(' ');

  const keepHold = useCallback(() => {
    if ('onscrollend' in window) return;
    window.clearTimeout(stillTimer.current);
    stillTimer.current = window.setTimeout(() => {
      held.current = false;
    }, STILL_MS);
  }, []);

  const holdOpen = useCallback(() => {
    held.current = true;
    keepHold();
    setState((prev) => (prev.tucked ? { ...prev, tucked: false } : prev));
  }, [keepHold]);

  useEffect(() => {
    let frame = 0;
    let turnedAt = window.scrollY;
    let tucked = false;

    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);

      if (y < 80 || held.current) {
        tucked = false;
        turnedAt = y;
      } else if (tucked ? y > turnedAt : y < turnedAt) {
        turnedAt = y; // still going the same way: measure the turn from here
      } else if (Math.abs(y - turnedAt) > TURN) {
        tucked = !tucked;
        turnedAt = y;
      }

      // The last chapter whose top has passed the upper part of the screen
      const line = document.documentElement.clientHeight * 0.4;
      let activeHref = null;
      for (const href of hrefs.split(' ')) {
        const el = document.getElementById(href.slice(1));
        if (el && el.getBoundingClientRect().top <= line) activeHref = href;
      }
      // The footer is too short to get that far up a tall screen: at the end of
      // the page it is the one being read
      const root = document.documentElement;
      const last = hrefs.slice(hrefs.lastIndexOf(' ') + 1);
      if (y > 80 && y + root.clientHeight >= root.scrollHeight - 4 && document.getElementById(last.slice(1))) {
        activeHref = last;
      }

      const scrolled = y > 24;
      const next = { scrolled, tucked, activeHref };
      setState((prev) =>
        prev.scrolled === scrolled && prev.tucked === tucked && prev.activeHref === activeHref ? prev : next,
      );
    };

    const schedule = () => {
      if (held.current) keepHold();
      if (!frame) frame = requestAnimationFrame(update);
    };

    // The jump is done, or the visitor takes over the scroll before it is
    const release = () => {
      if (!held.current) return;
      held.current = false;
      turnedAt = Math.max(0, window.scrollY);
    };

    update();
    window.addEventListener('scrollend', release);
    window.addEventListener('wheel', release, { passive: true });
    window.addEventListener('touchmove', release, { passive: true });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.clearTimeout(stillTimer.current);
      window.removeEventListener('scrollend', release);
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchmove', release);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [hrefs, keepHold]);

  return { ...state, holdOpen };
}
