import { useEffect, useState } from 'react';

/**
 * True once an element is more than a screen away from view. Phones have little
 * graphics memory: when it runs out, the browser can draw parts of the page as
 * bands of noise. What is far away lets go of its share.
 */
export function useFarAway(ref) {
  const [far, setFar] = useState(false);
  useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => setFar(!entry.isIntersecting), {
      rootMargin: '100% 0px',
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return far;
}
