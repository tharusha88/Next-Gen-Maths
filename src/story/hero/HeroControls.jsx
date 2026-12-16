import React from 'react';
import { Pause, Play } from 'lucide-react';

/**
 * One dot per hero screen, and pause/play, clear of Sir on every screen: at
 * the top right on wide screens, beside the brand line on phones (hero.css).
 */
export default function HeroControls({ count, index, onShow, paused, onTogglePause, canPlay, isSi }) {
  const pauseLabel = isSi ? 'තිර මාරුව නවත්වන්න' : 'Pause the sliding screens';
  const playLabel = isSi ? 'තිර මාරුව අරඹන්න' : 'Play the sliding screens';
  const PauseIcon = paused ? Play : Pause;

  return (
    <div className="story-hero-controls absolute z-20 flex items-center rounded-full border border-white/15 bg-slate-950/55 md:backdrop-blur-md">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onShow(i)}
          aria-label={isSi ? `${i + 1} වන තිරය පෙන්වන්න` : `Show screen ${i + 1}`}
          aria-current={i === index ? 'true' : undefined}
          className="flex h-11 min-w-11 items-center justify-center rounded-full outline-none lg:min-w-9 lg:first:pl-2 focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span
            className={`block h-2 rounded-full transition-[width,background-color] duration-300 ${
              i === index ? 'w-6 bg-cyan-300' : 'w-2 bg-white/60'
            }`}
          />
        </button>
      ))}
      {canPlay && (
        <button
          type="button"
          onClick={onTogglePause}
          aria-label={paused ? playLabel : pauseLabel}
          className="flex h-11 w-11 items-center justify-center rounded-full text-white outline-none hover:text-cyan-200 focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <PauseIcon aria-hidden="true" className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
