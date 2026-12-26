import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const FORMULAS = ['a² + b² = c²', 'sin²θ + cos²θ = 1', 'x = −b ± √Δ / 2a', 'A = πr²', 'C = 2πr'];

// One and a half sine periods across the 240 × 120 chart, as a smooth polyline
const WAVE_PATH = Array.from({ length: 56 }, (_, i) => {
  const x = 12 + i * 4;
  const y = 60 - 34 * Math.sin(((x - 12) / 220) * Math.PI * 3);
  return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(' ');

/**
 * Short full-screen "connecting to mathematics" screen shown after the
 * welcome question is answered (not when it is skipped). It removes itself by calling onDone.
 */
export default function MathLoader({ label, onDone }) {
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 700 : 1700;
  const [formulaIndex, setFormulaIndex] = useState(0);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const finish = setTimeout(() => onDoneRef.current(), duration);
    const ticker = reduceMotion
      ? null
      : setInterval(() => setFormulaIndex((n) => (n + 1) % FORMULAS.length), 380);
    return () => {
      clearTimeout(finish);
      if (ticker) clearInterval(ticker);
    };
  }, [duration, reduceMotion]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#040817] px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 math-blueprint-grid opacity-60"
      />

      <svg viewBox="0 0 240 120" aria-hidden="true" className="relative w-60 sm:w-72 overflow-visible">
        <defs>
          <linearGradient id="loader-wave" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="55%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>
        {/* Axes with tick marks */}
        <g stroke="rgba(148,163,184,0.35)" strokeWidth="1">
          <line x1="8" y1="60" x2="236" y2="60" />
          <line x1="12" y1="10" x2="12" y2="110" />
          {[56, 100, 144, 188, 232].map((x) => (
            <line key={x} x1={x} y1="57" x2={x} y2="63" />
          ))}
        </g>
        <motion.path
          d={WAVE_PATH}
          fill="none"
          stroke="url(#loader-wave)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduceMotion ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.3, ease: 'easeInOut' }}
          style={{ filter: 'drop-shadow(0 0 6px rgba(34,211,238,0.55))' }}
        />
      </svg>

      <div aria-hidden="true" className="relative mt-6 h-9 font-math italic text-2xl sm:text-3xl text-cyan-100">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={formulaIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="block whitespace-nowrap"
          >
            {FORMULAS[formulaIndex]}
          </motion.span>
        </AnimatePresence>
      </div>

      <p className="relative mt-3 text-sm text-slate-300">{label}</p>

      <div aria-hidden="true" className="relative mt-5 h-1 w-48 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full bg-gradient-quantum"
          style={{ originX: 0 }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: (duration - 100) / 1000, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  );
}
