import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

/**
 * One voice note: a play button and the note's real sound wave, which fills as
 * it plays and can be dragged (or moved with the arrow keys) to any point.
 * Nothing downloads until play is tapped. The dialog keeps track of which note
 * is `active`, so starting one stops the other.
 */
export default function VoiceNote({ name, detail, voice, active, onPlay, onStop, isSi }) {
  const audioRef = useRef(null);
  const [time, setTime] = useState(0);
  const [failed, setFailed] = useState(false);
  const share = Math.min(1, time / voice.seconds);

  useEffect(() => {
    if (!active) audioRef.current?.pause();
  }, [active]);

  const toggle = () => {
    if (active) {
      onStop();
      return;
    }
    setFailed(false);
    onPlay();
    // Started inside the tap itself: phones refuse sound that starts later
    audioRef.current.play().catch((error) => {
      if (error.name === 'AbortError') return; // paused again before it began
      setFailed(true);
      onStop();
    });
  };

  const seek = (event) => {
    const next = Number(event.target.value);
    audioRef.current.currentTime = next;
    setTime(next);
  };

  return (
    <div className={`voice-note flex items-center gap-3.5 rounded-2xl p-3 pr-4 ${active ? 'is-playing' : ''}`}>
      <audio
        ref={audioRef}
        src={voice.src}
        preload="none"
        onTimeUpdate={(event) => setTime(event.target.currentTime)}
        onEnded={() => {
          setTime(0);
          onStop();
        }}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={
          isSi
            ? `${name}: හඬ පණිවිඩය ${active ? 'නවත්වන්න' : 'අසන්න'}`
            : `${active ? 'Pause' : 'Play'} voice note: ${name}`
        }
        className="voice-play grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-full text-[#2a1606] outline-none focus-visible:ring-4 focus-visible:ring-amber-600"
      >
        {active ? (
          <Pause aria-hidden="true" className="h-5 w-5 fill-current" />
        ) : (
          <Play aria-hidden="true" className="ml-0.5 h-5 w-5 fill-current" />
        )}
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <p lang="en" className="truncate text-sm font-semibold text-[#2a1606]">
            {name}
            {detail && <span className="font-medium text-[#7c4a14]"> · {detail}</span>}
          </p>
          <span className="font-tabular shrink-0 text-xs text-[#6b4423]">
            {time > 0 ? `${clock(time)} / ${clock(voice.seconds)}` : clock(voice.seconds)}
          </span>
        </div>
        {failed ? (
          <p role="alert" className="flex h-8 items-center text-xs font-medium text-red-800">
            {isSi ? 'අසන්න බැරි වුණා. නැවත උත්සාහ කරන්න.' : 'Couldn\'t play this. Please try again.'}
          </p>
        ) : (
          <div className="voice-wave relative mt-1 h-8">
            <Bars wave={voice.wave} className="text-[#7c4a14]/30" />
            <Bars wave={voice.wave} className="text-amber-700" style={{ clipPath: `inset(0 ${100 - share * 100}% 0 0)` }} />
            <input
              type="range"
              min="0"
              max={voice.seconds}
              step="1"
              value={Math.round(time)}
              onChange={seek}
              aria-label={isSi ? `${name}: හඬ පණිවිඩයේ ස්ථානය` : `Position in voice note: ${name}`}
              aria-valuetext={`${clock(time)} / ${clock(voice.seconds)}`}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function Bars({ wave, className, style }) {
  return (
    <div aria-hidden="true" style={style} className={`voice-bars absolute inset-0 flex items-center gap-[2px] ${className}`}>
      {wave.map((height, i) => (
        <span key={i} style={{ height: `${height}%`, '--i': i }} className="min-w-0 flex-1 rounded-full bg-current" />
      ))}
    </div>
  );
}
