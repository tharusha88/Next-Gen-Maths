import React, { useEffect, useRef } from 'react';
import FloatingEquations from './FloatingEquations';

/**
 * Interactive Mathematical Coordinate Canvas & Cursor Spotlight
 * Updates CSS custom properties directly on the DOM node (zero React re-renders).
 */
export default function MathBackdrop() {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId = null;
    const handlePointerMove = (e) => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        el.style.setProperty('--spot-x', `${e.clientX}px`);
        el.style.setProperty('--spot-y', `${e.clientY}px`);
        rafId = null;
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      style={{ '--spot-x': '70vw', '--spot-y': '28vh' }}
    >
      {/* Ambient Radial Light Orbs */}
      <div
        className="absolute -top-40 -left-32 w-[34rem] h-[34rem] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.55) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-[12%] -right-36 w-[36rem] h-[36rem] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.55) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-[-12rem] left-[28%] w-[32rem] h-[32rem] rounded-full opacity-15 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.35) 0%, transparent 70%)',
        }}
      />

      {/* Base Coordinate Grid */}
      <div className="absolute inset-0 math-blueprint-grid" />

      {/* Cursor-Illuminated Coordinate Spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(520px circle at var(--spot-x) var(--spot-y), rgba(34, 211, 238, 0.11), transparent 72%)',
        }}
      />

      {/* Subtle Architectural Polar Geometry SVG */}
      <svg
        className="absolute top-16 right-[4%] w-[460px] h-[460px] opacity-[0.07] text-cyan-300 hidden lg:block"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="200" cy="200" r="125" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="200" r="70" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
        <line x1="0" y1="200" x2="400" y2="200" stroke="currentColor" strokeWidth="0.75" />
        <line x1="200" y1="0" x2="200" y2="400" stroke="currentColor" strokeWidth="0.75" />
        <line x1="58" y1="342" x2="342" y2="58" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 5" />
      </svg>

      {/* O/L syllabus equations drifting slowly behind all content */}
      <FloatingEquations />
    </div>
  );
}
