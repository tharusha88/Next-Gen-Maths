import React from 'react';
import { Pause, Play } from 'lucide-react';

/**
 * One dot per hero screen, and pause/play, clear of Sir on every screen: at
 * the top right on wide screens, beside the brand line on phones (hero.css).
 * The bar is drawn 1.75rem high (::before), but each button stays 2.75rem high
 * so that it is easy to tap.
 */
export default function HeroControls({ count, index, onShow, paused, onTogglePause, canPlay, isSi }) {
  const pauseLabel = isSi ? 'තිර මාරුව නවත්වන්න' : 'Pause the sliding screens';
  const playLabel = isSi ? 'තිර මාරුව අරඹන්න' : 'Play the sliding screens';
  const PauseIcon = paused ? Play : Pause;

  return (
    <div className="story-hero-controls absolute z-20 flex items-center px-1 before:absolute before:inset-x-0 before:inset-y-2 before:rounded-full before:border before:border-white/15 before:bg-slate-950/55 before:content-[''] md:before:backdrop-blur-md">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onShow(i)}
          aria-label={isSi ? `${i + 1} වන තිරය පෙන්වන්න` : `Show screen ${i + 1}`}
          aria-current={i === index ? 'true' : undefined}
          className="group relative flex h-11 w-6 items-center justify-center outline-none"
        >
          <span
            className={`block h-1.5 rounded-full ring-cyan-400 ring-offset-2 ring-offset-slate-950 transition-[width,background-color] duration-300 group-focus-visible:ring-2 ${
              i === index ? 'w-4 bg-cyan-300' : 'w-1.5 bg-white/60'
            }`}
          />
        </button>
      ))}
      {canPlay && (
        <button
          type="button"
          onClick={onTogglePause}
          aria-label={paused ? playLabel : pauseLabel}
          className="group relative flex h-11 w-6 items-center justify-center text-white outline-none hover:text-cyan-200"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full ring-cyan-400 group-focus-visible:ring-2">
            <PauseIcon aria-hidden="true" className="h-3 w-3" />
          </span>
        </button>
      )}
    </div>
  );
}
