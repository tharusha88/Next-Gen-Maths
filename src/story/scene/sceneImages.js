import { useEffect, useState } from 'react';
import { useMotionValueEvent } from 'framer-motion';

/**
 * The rendered scenery in public/images/scene/ (made by tools/scenery/).
 * Phones get the smaller ridges: less to download and to keep in memory.
 */
const BASE = `${import.meta.env.BASE_URL}images/scene/`;

export const sceneImage = (name) => `${BASE}${name}.webp`;
export const ridgeImage = (ridge, look, small) => sceneImage(`${ridge}-${look}${small ? '-sm' : ''}`);

/**
 * False while the hero loads; true once the visitor scrolls on or the page has
 * been up for a few seconds. The dawn pictures wait for it, so they never
 * compete with Sir's photo and the night scene.
 */
export function useLaterScenes(position) {
  const [later, setLater] = useState(false);
  useMotionValueEvent(position, 'change', (value) => {
    if (value > 0.3) setLater(true);
  });
  useEffect(() => {
    if (position.get() > 0.3) setLater(true);
    const timer = window.setTimeout(() => setLater(true), 5000);
    return () => window.clearTimeout(timer);
  }, [position]);
  return later;
}
