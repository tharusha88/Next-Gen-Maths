import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { useStoryPosition } from './storyPosition';
import MathMountain from './MathMountain';
import StarField from './scene/StarField';
import { sceneImage, useLaterScenes } from './scene/sceneImages';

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

// Rendered clouds (tools/scenery/render-sky.mjs) over the gradients from the
// climb on; the gradient shows until each picture has loaded
const CLOUDS = { 3: 'sky-predawn', 4: 'sky-sunrise', 5: 'sky-morning' };

function SkyLayer({ index, position, later }) {
  // Layer 0 is always shown; layer n fades in as the story reaches chapter n+1
  const opacity = useTransform(position, [index - 1, index], [0, 1]);
  // Only the one or two skies that can be seen are drawn: not those still
  // clear, nor those the next one covers completely
  const visibility = useTransform(position, (at) =>
    (index === 0 || at > index - 1) && (index === SKIES.length - 1 || at < index + 1) ? 'visible' : 'hidden'
  );
  return (
    <motion.div
      className="absolute inset-0"
      style={{ backgroundImage: SKIES[index], opacity: index === 0 ? 1 : opacity, visibility }}
    >
      {later && CLOUDS[index] && (
        <picture>
          {/* A phone only shows the middle of the sky: this copy is just that
              part, for less than half the graphics memory */}
          <source media="(max-width: 767px)" srcSet={sceneImage(`${CLOUDS[index]}-sm`)} />
          <img
            src={sceneImage(CLOUDS[index])}
            alt=""
            decoding="async"
            fetchpriority="low"
            draggable="false"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
      )}
    </motion.div>
  );
}

export default function StorySky() {
  const position = useStoryPosition();
  const later = useLaterScenes(position);
  const starsShown = useTransform(position, (at) => (at < 3.5 ? 'visible' : 'hidden'));
  // Hidden stars stop twinkling (story.css), so a resting page draws nothing
  const twinkling = useTransform(position, (at) => (at < 3.5 ? 'running' : 'paused'));
  const starOpacity = useTransform(position, [0, 1, 2, 3, 3.5], [1, 1, 0.75, 0.3, 0]);

  return (
    <div aria-hidden="true" className="story-sky pointer-events-none fixed inset-x-0 top-0 z-0 overflow-hidden">
      {SKIES.map((_, index) => (
        <SkyLayer key={index} index={index} position={position} later={later} />
      ))}

      <motion.div className="absolute inset-0" style={{ opacity: starOpacity, visibility: starsShown, '--twinkling': twinkling }}>
        <StarField />
      </motion.div>

      <MathMountain />
    </div>
  );
}
