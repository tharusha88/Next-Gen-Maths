import React, { useEffect, useRef } from 'react';
import { sceneImage } from './sceneImages';

/**
 * The night sky: hundreds of faint stars and a few bright ones, in the colours
 * real stars have, drawn once at the screen's own sharpness; behind them, the
 * Milky Way. A handful of bright stars twinkle.
 */
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Most stars are white to pale blue; some are yellow, a few orange
const COLOURS = ['214,226,255', '232,238,255', '255,252,246', '255,240,214', '255,218,180'];
const pickColour = (r) => COLOURS[r < 0.34 ? 0 : r < 0.62 ? 1 : r < 0.82 ? 2 : r < 0.94 ? 3 : 4];

function drawStars(canvas) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const context = canvas.getContext('2d');
  if (!context) return;
  context.scale(ratio, ratio);
  const random = seeded(7);
  const count = Math.round((width * height) / 900);
  for (let i = 0; i < count; i += 1) {
    const x = random() * width;
    const y = random() * height;
    const colour = pickColour(random());
    // Each step brighter is far rarer, as in the real sky; haze hides the low ones
    const bright = Math.min(1, 0.1 / (random() ** 0.62 + 0.085));
    const alpha = Math.min(0.95, bright) * Math.max(0, 1 - (y / height) ** 2.2);
    const radius = 0.38 + bright * 0.62;
    if (bright > 0.62) {
      const glow = context.createRadialGradient(x, y, 0, x, y, radius * 4.5);
      glow.addColorStop(0, `rgba(${colour},${alpha * 0.42})`);
      glow.addColorStop(1, `rgba(${colour},0)`);
      context.fillStyle = glow;
      context.fillRect(x - 6, y - 6, 12, 12);
    }
    context.fillStyle = `rgba(${colour},${alpha})`;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }
}

const TWINKLERS = [0, 1, 2].map((group) => {
  const random = seeded([7, 19, 41][group]);
  return Array.from({ length: 7 }, () => ({
    x: random() * 100,
    y: random() * 55,
    size: 5 + random() * 5,
    colour: pickColour(random()),
  }));
});

export default function StarField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    let drawn = '';
    const draw = () => {
      // A phone's address bar sliding away changes only the height, a little:
      // keep the stars still unless the screen really changed
      const key = `${canvas.clientWidth}:${Math.round(canvas.clientHeight / 160)}`;
      if (key === drawn) return;
      drawn = key;
      drawStars(canvas);
    };
    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, []);

  return (
    <>
      <img
        src={sceneImage('sky-milkyway')}
        alt=""
        decoding="async"
        fetchpriority="low"
        draggable="false"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {TWINKLERS.map((stars, group) => (
        <div key={group} className={`story-twinkle story-twinkle-${group} absolute inset-0`}>
          {stars.map((star, i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                background: `radial-gradient(circle, #fff 0%, rgba(${star.colour},0.85) 14%, rgba(${star.colour},0.2) 36%, transparent 70%)`,
              }}
            />
          ))}
        </div>
      ))}
    </>
  );
}
