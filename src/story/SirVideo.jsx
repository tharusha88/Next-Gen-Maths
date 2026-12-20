import React, { useEffect, useRef, useState } from 'react';
import { Captions } from 'lucide-react';

/**
 * "A message from Sir": the full 3 min 24 s video (in Sinhala). Only its
 * thumbnail loads with the page; the video itself starts downloading when tapped.
 * Phones and slow or data-saving connections get the 13 MB 480p copy, larger
 * screens the 26 MB 720p one. Both start playing before they finish loading.
 */
const BASE = import.meta.env.BASE_URL;
const POSTER = `${BASE}images/sir-message-thumb.jpg`;
const POSTER_WEBP = `${BASE}images/sir-message-thumb.webp`;

// Captions: WebVTT files dropped into ./captions, named sir-message.si.vtt
// (Sinhala) and sir-message.en.vtt (English), are picked up by the build on
// their own. With none there, the video simply has no captions. They are made
// with the timing tool in tools/caption-timer.html (see captions/README.md).
const CAPTION_FILES = import.meta.glob('./captions/sir-message.*.vtt', {
  query: '?url',
  import: 'default',
  eager: true,
});
const CAPTION_LABELS = { si: 'සිංහල', en: 'English' };
const CAPTIONS = Object.entries(CAPTION_FILES)
  .map(([path, url]) => {
    const lang = path.match(/\.([a-z]{2})\.vtt$/)?.[1];
    return lang && { lang, url, label: CAPTION_LABELS[lang] || lang };
  })
  .filter(Boolean);

function pickSource() {
  const connection = navigator.connection;
  const slow = Boolean(connection && (connection.saveData || /2g|3g/.test(connection.effectiveType || '')));
  const small = window.matchMedia('(max-width: 767px)').matches;
  return `${BASE}video/sir-message-${slow || small ? '480p' : '720p'}.mp4`;
}

export default function SirVideo({ title, button, captionsNote, isSi }) {
  const [source, setSource] = useState(null);
  // Captions in the visitor's language are on from the start; Sinhala otherwise
  const shownCaptions = (CAPTIONS.find((c) => c.lang === (isSi ? 'si' : 'en')) || CAPTIONS.find((c) => c.lang === 'si'))?.lang;
  const videoRef = useRef(null);

  // The play button disappears on tap: keep keyboard focus on the player
  useEffect(() => {
    if (source) videoRef.current?.focus();
  }, [source]);

  return (
    <figure className="story-card-dawn rounded-3xl p-2.5 sm:p-3">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#1a0f05]">
        {source ? (
          <video
            ref={videoRef}
            src={source}
            poster={POSTER}
            controls
            autoPlay
            playsInline
            preload="auto"
            aria-describedby="sir-video-title"
            className="story-video h-full w-full"
          >
            {CAPTIONS.map((c) => (
              <track key={c.lang} kind="captions" src={c.url} srcLang={c.lang} label={c.label} default={c.lang === shownCaptions} />
            ))}
          </video>
        ) : (
          <button
            type="button"
            onClick={() => setSource(pickSource())}
            aria-describedby="sir-video-title"
            className="group absolute inset-0 h-full w-full cursor-pointer rounded-2xl outline-none"
          >
            <picture>
              <source type="image/webp" srcSet={POSTER_WEBP} />
              <img
                src={POSTER}
                alt=""
                width="1280"
                height="720"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </picture>
            {/* The picture has its own "Watch video" button drawn in: nothing over it */}
            <span className="sr-only">{button}</span>
            {/* Drawn inside, above the poster: the frame's overflow clips an outer outline */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl ring-inset ring-amber-300 group-focus-visible:ring-4" />
            {CAPTIONS.length > 0 && (
              <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white sm:right-4 sm:top-4">
                <Captions aria-hidden="true" className="h-4 w-4" />
                {captionsNote}
              </span>
            )}
          </button>
        )}
      </div>
      <figcaption className="flex items-baseline justify-between gap-4 px-2 pb-1 pt-3">
        <span id="sir-video-title" className="text-lg font-bold text-[#2a1606]">
          {title}
        </span>
        <span className="font-tabular text-sm text-[#6b4423]">3:24</span>
      </figcaption>
    </figure>
  );
}
