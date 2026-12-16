import { startTransition, useEffect, useState } from 'react';

/**
 * False while only the hero is on the page, then true. On a slow phone, laying
 * out every chapter at once held the hero back; the other chapters are far
 * below the fold, so they are built as soon as it has been drawn.
 *
 * True from the start when the page has a place to find first: a link such as
 * /#timetable, or a refresh or "back" that returns to where the visitor was.
 */
function hasPlaceToFind() {
  if (window.location.hash) return true;
  const [visit] = window.performance?.getEntriesByType?.('navigation') ?? [];
  // Once loaded (a first visit is past the language page by then) the browser
  // has already been to any place it was going to
  return !visit || (visit.type !== 'navigate' && document.readyState !== 'complete');
}

export function useRestOfStory() {
  const [ready, setReady] = useState(hasPlaceToFind);
  useEffect(() => {
    if (ready) return undefined;
    // Two frames: the first draws the hero, the second follows it
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => startTransition(() => setReady(true)));
    });
    // Frames stop in a background tab; the page is still built there
    const timer = window.setTimeout(() => setReady(true), 1500);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [ready]);
  return ready;
}
