import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { ridgeImage } from './sceneImages';

/**
 * One rendered ridge: the moonlit picture, with the same ridge at dawn fading
 * in over it. `scale` is the pull-back, from the bottom centre. Children (the
 * path, the student) ride on the ridge and scale with it.
 */
export default function RidgeLayer({ ridge, scale, dawn, small, later, children }) {
  // Once dawn covers it completely, the night picture would only show as a dark
  // line around the soft edges
  const night = useTransform(dawn, [0.97, 1], [1, 0]);
  const nightShown = useTransform(dawn, (amount) => (amount < 1 ? 'visible' : 'hidden'));
  const dawnShown = useTransform(dawn, (amount) => (amount > 0 ? 'visible' : 'hidden'));
  return (
    <motion.div className="absolute inset-0 will-change-transform" style={{ scale, originX: 0.5, originY: 1 }}>
      <motion.img
        src={ridgeImage(ridge, 'night', small)}
        alt=""
        decoding="async"
        fetchpriority="low"
        draggable="false"
        className="story-ridge-picture absolute inset-0 h-full w-full max-w-none"
        style={later ? { opacity: night, visibility: nightShown } : undefined}
      />
      {later && (
        <motion.img
          src={ridgeImage(ridge, 'dawn', small)}
          alt=""
          decoding="async"
          fetchpriority="low"
          draggable="false"
          className="story-ridge-picture absolute inset-0 h-full w-full max-w-none"
          style={{ opacity: dawn, visibility: dawnShown }}
        />
      )}
      {children}
    </motion.div>
  );
}
