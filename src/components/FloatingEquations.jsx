import React from 'react';

/**
 * O/L syllabus equations drifting slowly behind every section.
 * Positions are % of the viewport (the backdrop is fixed). Each item drifts by
 * (dx, dy) px and tilts between two angles over `dur` seconds; negative delays
 * start them mid-cycle so they never move in step. `phone: false` hides the
 * item below 768 px to keep small screens calm. The motion itself lives in
 * index.css (.floating-equation) and is off for reduced-motion users.
 */
const EQUATIONS = [
  // Large, very faint anchors
  { text: 'a² + b² = c²', pos: { top: '11%', left: '3%' }, size: 'text-5xl sm:text-7xl', tone: 'text-cyan-300/[0.13]', dx: 34, dy: -26, rot: [-3, 1], dur: 28, delay: -3 },
  { text: 'x = (−b ± √Δ) / 2a', pos: { top: '57%', right: '3%' }, size: 'text-4xl sm:text-6xl', tone: 'text-blue-300/[0.13]', dx: -30, dy: 22, rot: [2, -2], dur: 32, delay: -11 },
  { text: 'sin²θ + cos²θ = 1', pos: { bottom: '7%', left: '5%' }, size: 'text-5xl sm:text-7xl', tone: 'text-amber-300/[0.12]', dx: 26, dy: -30, rot: [-1, 3], dur: 30, delay: -7 },

  // Medium, spread across the screen
  { text: 'A = πr²', pos: { top: '6%', left: '44%' }, size: 'text-3xl sm:text-4xl', tone: 'text-cyan-200/[0.15]', dx: 22, dy: 28, rot: [-4, 2], dur: 22, delay: -5 },
  { text: 'm = (y₂ − y₁) / (x₂ − x₁)', pos: { top: '4%', right: '16%' }, size: 'text-2xl sm:text-3xl', tone: 'text-blue-200/[0.14]', dx: -24, dy: 20, rot: [2, -1], dur: 26, delay: -14, phone: false },
  { text: '(a + b)² = a² + 2ab + b²', pos: { top: '24%', right: '5%' }, size: 'text-2xl sm:text-4xl', tone: 'text-cyan-300/[0.14]', dx: -28, dy: -18, rot: [-2, 2], dur: 27, delay: -9 },
  { text: 'V = ⅓πr²h', pos: { top: '17%', left: '60%' }, size: 'text-3xl sm:text-4xl', tone: 'text-amber-200/[0.14]', dx: 20, dy: -24, rot: [3, -2], dur: 24, delay: -2, phone: false },
  { text: '∠A + ∠B + ∠C = 180°', pos: { top: '30%', left: '4%' }, size: 'text-2xl sm:text-3xl', tone: 'text-blue-200/[0.15]', dx: 30, dy: 16, rot: [-2, 2], dur: 23, delay: -16 },
  { text: 'y = mx + c', pos: { top: '36%', left: '32%' }, size: 'text-3xl sm:text-5xl', tone: 'text-cyan-200/[0.13]', dx: -20, dy: -26, rot: [1, -3], dur: 25, delay: -6 },
  { text: 'a² − b² = (a + b)(a − b)', pos: { top: '40%', right: '20%' }, size: 'text-2xl sm:text-3xl', tone: 'text-amber-200/[0.14]', dx: 24, dy: 22, rot: [-1, 2], dur: 29, delay: -19, phone: false },
  { text: 'Tₙ = a + (n − 1)d', pos: { top: '46%', left: '6%' }, size: 'text-3xl sm:text-4xl', tone: 'text-cyan-300/[0.14]', dx: 26, dy: -20, rot: [2, -2], dur: 26, delay: -12 },
  { text: 'C = 2πr', pos: { top: '50%', left: '52%' }, size: 'text-3xl sm:text-4xl', tone: 'text-blue-300/[0.14]', dx: -22, dy: 24, rot: [-3, 1], dur: 21, delay: -8, phone: false },
  { text: 'P(A) = n(A) / n(S)', pos: { top: '66%', left: '4%' }, size: 'text-2xl sm:text-3xl', tone: 'text-amber-200/[0.14]', dx: 28, dy: 18, rot: [1, -2], dur: 27, delay: -4 },
  { text: 'tan θ = sin θ / cos θ', pos: { top: '72%', left: '38%' }, size: 'text-2xl sm:text-4xl', tone: 'text-cyan-200/[0.14]', dx: -26, dy: -22, rot: [-2, 2], dur: 30, delay: -15 },
  { text: 'aᵐ × aⁿ = aᵐ⁺ⁿ', pos: { top: '80%', right: '28%' }, size: 'text-3xl sm:text-4xl', tone: 'text-blue-200/[0.15]', dx: 22, dy: -26, rot: [2, -3], dur: 24, delay: -10, phone: false },
  { text: 'log ab = log a + log b', pos: { bottom: '5%', right: '4%' }, size: 'text-2xl sm:text-3xl', tone: 'text-cyan-300/[0.14]', dx: -24, dy: -16, rot: [-1, 2], dur: 28, delay: -17 },
];

export default function FloatingEquations() {
  return EQUATIONS.map((eq) => (
    <span
      key={eq.text}
      className={`floating-equation absolute font-math italic whitespace-nowrap select-none ${eq.size} ${eq.tone} ${
        eq.phone === false ? 'hidden md:block' : ''
      }`}
      style={{
        ...eq.pos,
        '--eq-dx': `${eq.dx}px`,
        '--eq-dy': `${eq.dy}px`,
        '--eq-rot-a': `${eq.rot[0]}deg`,
        '--eq-rot-b': `${eq.rot[1]}deg`,
        '--eq-dur': `${eq.dur}s`,
        '--eq-delay': `${eq.delay}s`,
      }}
    >
      {eq.text}
    </span>
  ));
}
