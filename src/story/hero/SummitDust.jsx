import React from 'react';

const FOLDER = `${import.meta.env.BASE_URL}images/summit/`;

// Where each letter stands on the stage, in hundredths of its width. The gap
// Sir fills is at the T, so its bar shows on both sides of his head.
const LETTERS = [
  { char: 'm', left: -1.8, width: 24.6 },
  { char: 'a', left: 18.4, width: 18.7 },
  { char: 't', left: 38.1, width: 23.8 },
  { char: 'h', left: 62.6, width: 19.7 },
  { char: 's', left: 79.6, width: 18.5 },
];

// [picture, left %, top %, width %, wait in seconds]
const BEHIND = [
  [2, -8, 10, 62, 0],
  [1, 28, 4, 66, 0.1],
  [3, 50, 12, 60, 0.2],
];
const BEFORE = [
  [3, -6, 24, 50, 0.15],
  [2, 26, 26, 50, 0.3],
  [1, 56, 22, 52, 0.25],
];

// Chips thrown out of the burst: [picture, left %, top %, size %, then how far
// right and down they fly, in hundredths of the stage's height, and the turn]
const STONES = [
  [0, 22, 38, 4.5, -26, -30, -200],
  [1, 32, 36, 3, -14, -42, 260],
  [2, 41, 40, 3.6, -34, -8, -320],
  [3, 60, 38, 4.2, 12, -40, 180],
  [4, 70, 36, 3.2, 24, -26, 300],
  [5, 78, 40, 4.8, 22, -10, -240],
  [1, 50, 34, 2.4, 4, -38, 340],
  [4, 14, 42, 2.8, -16, -14, 220],
];

function Puffs({ puffs }) {
  return puffs.map(([picture, left, top, width, wait], i) => (
    <span
      key={i}
      className={`summit-puff absolute ${i === 1 ? 'summit-puff-extra' : ''}`}
      style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, '--wait': `${wait}s` }}
    >
      <img src={`${FOLDER}dust-${picture}.webp`} alt="" width="512" height="512" className="block h-auto w-full" />
    </span>
  ));
}

/**
 * The show behind Sir on hero screen 3: a burst of dust, and the word MATHS in
 * stone rising out of it. Small still pictures (tools/scenery/summit-dust.py)
 * that summit.css only moves and fades, so it costs far less than a video.
 */
export function StoneWord() {
  return (
    <>
      <Puffs puffs={BEHIND} />
      {LETTERS.map(({ char, left, width }, i) => (
        <img
          key={char}
          src={`${FOLDER}letter-${char}.webp`}
          alt=""
          className="summit-letter absolute h-auto"
          style={{ left: `${left}%`, width: `${width}%`, '--wait': `${0.35 + [0.24, 0.1, 0, 0.14, 0.3][i]}s` }}
        />
      ))}
      <Puffs puffs={BEFORE} />
      {STONES.map(([picture, left, top, size, x, y, turn], i) => (
        <span
          key={i}
          className={`summit-stone absolute ${i > 3 ? 'summit-stone-extra' : ''}`}
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: `${size}%`,
            backgroundImage: `url(${FOLDER}stones.webp)`,
            backgroundPosition: `${picture * 20}% 0`,
            '--x': x / 100,
            '--y': y / 100,
            '--turn': `${turn}deg`,
            '--wait': `${0.1 + (i % 4) * 0.06}s`,
          }}
        />
      ))}
    </>
  );
}
