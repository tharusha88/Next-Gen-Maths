import React from 'react';
import { motion, useTransform } from 'framer-motion';

/**
 * The rising sun, built the way a camera sees it: a small disc too bright to
 * have an edge, a tight bloom, and a wide glow that warms the air. `part`
 * "sky" goes behind the ridges; "glare" goes in front, so the light spills
 * over the summit as it does in a photo taken into the sun.
 * x and y are in picture units, `unit` is the size of one unit in pixels.
 */
export default function Sun({ part, x, y, unit, opacity }) {
  const top = useTransform(y, (value) => value * unit);
  const visibility = useTransform(opacity, (amount) => (amount > 0 ? 'visible' : 'hidden'));
  return (
    <motion.div className="absolute top-0 h-0 w-0" style={{ left: x * unit, y: top, opacity, visibility }}>
      <span className={`story-sun story-sun-${part}`} style={{ '--sun': `${unit * 100}px` }} />
      {part === 'sky' && <span className="story-sun story-sun-disc" style={{ '--sun': `${unit * 100}px` }} />}
    </motion.div>
  );
}
