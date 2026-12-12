import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { useStoryPosition } from './storyPosition';
import MathMountain from './MathMountain';

/**
 * The fixed sky behind the whole story: night → deep night → first glow →
 * pre-dawn violet → gold sunrise → morning blue. One layer per chapter; each
 * fades in over the one before (opacity only, so scrolling stays smooth on
 * phones). Stars fade as dawn comes; the mountain sits in front.
 */
const SKIES = [
  // 1 The Light: night, with a hint of the teal studio light at the horizon
  'linear-gradient(180deg, #020617 0%, #061229 55%, #0a2230 100%)',
  // 2 "I can't": deep night
  'linear-gradient(180deg, #010309 0%, #030816 60%, #070d22 100%)',
  // 3 A hand held out: night, first glow on the horizon
  'linear-gradient(180deg, #030a1f 0%, #0b1638 55%, #2b2058 100%)',
  // 4 The climb: pre-dawn violet
  'linear-gradient(180deg, #120d36 0%, #34205f 50%, #6e3569 100%)',
  // 5 Sunrise: gold dawn (this chapter's text is dark)
  'linear-gradient(180deg, #ffe6a8 0%, #ffc56e 50%, #ff9d6b 100%)',
  // 6 Base camp: clear morning blue, deep enough for light text
  'linear-gradient(180deg, #0a2f66 0%, #0f4c8a 55%, #14609f 100%)',
];

// Stars from a fixed seed, so they sit in the same place on every visit
function makeStars(count, seed) {
  let s = seed;
  const random = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  return Array.from({ length: count }, () => ({
    x: random() * 100,
    y: random() * 70,
    r: 0.6 + random() * 1.2,
    o: 0.35 + random() * 0.6,
  }));
}

const STAR_GROUPS = [makeStars(36, 7), makeStars(30, 19), makeStars(24, 41)];

function SkyLayer({ index, position }) {
  // Layer 0 is always shown; layer n fades in as the story reaches chapter n+1
  const opacity = useTransform(position, [index - 1, index], [0, 1]);
  return (
    <motion.div
      className="absolute inset-0"
      style={{ backgroundImage: SKIES[index], opacity: index === 0 ? 1 : opacity }}
    />
  );
}

export default function StorySky() {
  const position = useStoryPosition();
  const starOpacity = useTransform(position, [0, 2.4, 3.4], [1, 1, 0]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {SKIES.map((_, index) => (
        <SkyLayer key={index} index={index} position={position} />
      ))}

      <motion.div className="absolute inset-0" style={{ opacity: starOpacity }}>
        {STAR_GROUPS.map((stars, group) => (
          <div key={group} className={`story-twinkle story-twinkle-${group} absolute inset-0`}>
            {stars.map((star, i) => (
              <span
                key={i}
                className="absolute rounded-full bg-slate-50"
                style={{
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  width: `${star.r * 2}px`,
                  height: `${star.r * 2}px`,
                  opacity: star.o,
                }}
              />
            ))}
          </div>
        ))}
      </motion.div>

      <MathMountain />
    </div>
  );
}
