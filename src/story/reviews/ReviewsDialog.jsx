import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, PenLine, X } from 'lucide-react';
import { REVIEWS } from '../../data/storyReviews';
import { useLightDismiss } from './useLightDismiss';
import { HAS_VOICES, VOICES } from './voices';
import VoiceNote from './VoiceNote';

const SOURCE_ICONS = { letter: PenLine, message: MessageCircle, card: Mail };
const FILTERS = ['all', 'students', 'parents'];
const countOf = (filter) => REVIEWS.filter((r) => filter === 'all' || r.from === filter).length;

/**
 * Every review in one native <dialog>, so the page stays short: the voice
 * notes first, then the written ones in full. It grows out of the card or
 * button that was tapped (`opened.x`, `opened.y`) and, for a card, starts at
 * that person's review (`opened.id`). The motion is in reviews.css.
 */
export default function ReviewsDialog({ opened, onClose, title, t, isSi }) {
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const [built, setBuilt] = useState(false); // filled in the first time it opens
  const [filter, setFilter] = useState('all');
  const [playing, setPlaying] = useState(null);
  useLightDismiss(dialogRef);

  useEffect(() => {
    if (!opened) return;
    setBuilt(true);
    setFilter('all');
  }, [opened]);

  // Opens once all its reviews are in place (the last visit's filter cleared
  // too), so it can start at the right one
  useEffect(() => {
    const dialog = dialogRef.current;
    const body = bodyRef.current;
    if (!opened || !built || filter !== 'all' || dialog.open) return;
    dialog.style.setProperty('--from-x', `${opened.x - window.innerWidth / 2}px`);
    dialog.style.setProperty('--from-y', `${opened.y - window.innerHeight / 2}px`);
    document.querySelectorAll('video').forEach((video) => video.pause());
    dialog.showModal();
    const target = opened.id && body.querySelector(`[data-review="${opened.id}"]`);
    body.scrollTop = target ? target.offsetTop - 20 : 0;
  }, [opened, built, filter]);

  const pickFilter = (next) => {
    setFilter(next);
    setPlaying(null);
    bodyRef.current.scrollTop = 0;
  };

  const shown = REVIEWS.filter((r) => filter === 'all' || r.from === filter);
  const voices = shown.filter((r) => !r.text);
  const written = shown.filter((r) => r.text);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: 'any' }}
      aria-labelledby="reviews-dialog-title"
      onClose={() => {
        setPlaying(null);
        onClose();
      }}
      className="reviews-dialog m-auto max-h-[88vh] max-h-[88dvh] w-[min(94vw,64rem)] rounded-3xl bg-transparent p-0 text-[#2a1606] outline-none"
    >
      {built && (
        <div className="reviews-panel relative flex max-h-[88vh] max-h-[88dvh] flex-col overflow-hidden supports-[overflow:clip]:overflow-clip rounded-3xl">
          <div className="relative z-10 grid shrink-0 grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 border-b border-[#7c4a14]/15 px-5 py-4 sm:px-8 sm:py-5 md:grid-cols-[1fr_auto_auto] short:py-2.5">
            <div className="min-w-0">
              <h2
                id="reviews-dialog-title"
                className={`${isSi ? 'font-display-si' : 'font-display-en'} text-2xl font-extrabold leading-heading sm:text-3xl`}
              >
                {title}
              </h2>
              <p className="mt-1 text-sm font-medium leading-snug text-[#7c4a14] short:hidden">{HAS_VOICES ? t.intro : t.introWritten}</p>
            </div>

            <div role="group" aria-label={isSi ? 'අදහස් තෝරන්න' : 'Filter reviews'} className="reviews-filter col-span-2 row-start-2 flex rounded-full p-1 md:col-span-1 md:row-start-auto">
              {FILTERS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => pickFilter(key)}
                  aria-pressed={filter === key}
                  className={`relative z-0 inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-amber-700 sm:px-4 ${
                    filter === key ? 'text-white' : 'text-[#6b4423] hover:text-[#2a1606]'
                  }`}
                >
                  {filter === key && (
                    <motion.span
                      layoutId="reviews-active-filter"
                      transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#3b1d08]"
                    />
                  )}
                  <span>{t.filters[key]}</span>
                  <span className="font-tabular text-xs opacity-75">{countOf(key)}</span>
                </button>
              ))}
            </div>

            <form method="dialog" className="col-start-2 row-start-1 md:col-start-3">
              <button
                type="submit"
                autoFocus
                aria-label={isSi ? 'අදහස් වසන්න' : 'Close reviews'}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#7c4a14]/25 bg-white/60 text-[#4a2a0c] outline-none transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-amber-700"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </form>
          </div>

          <div
            ref={bodyRef}
            tabIndex={0}
            role="region"
            aria-labelledby="reviews-dialog-title"
            className="reviews-scroll relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-8 pt-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-700 sm:px-8"
          >
            {HAS_VOICES && <h3 className="text-base font-bold text-[#7c4a14]">{t.voices}</h3>}
            {HAS_VOICES && <ul className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {voices.map((review, i) => (
                <li key={review.id} style={{ '--n': i }} className="review-rise min-w-0">
                  <VoiceNote
                    name={review.name}
                    detail={review.detail}
                    voice={VOICES[review.id]}
                    active={playing === review.id}
                    onPlay={() => setPlaying(review.id)}
                    onStop={() => setPlaying((now) => (now === review.id ? null : now))}
                    isSi={isSi}
                  />
                </li>
              ))}
            </ul>}

            <h3 className={`${HAS_VOICES ? 'mt-7 ' : ''}text-base font-bold text-[#7c4a14]`}>{t.written}</h3>
            <ul className="mt-3 gap-4 md:columns-2">
              {written.map((review, i) => (
                <li
                  key={review.id}
                  data-review={review.id}
                  style={{ '--n': i + 2 }}
                  className="review-rise mb-4 break-inside-avoid"
                >
                  <WrittenReview review={review} label={t.sources[review.source]} chosen={opened?.id === review.id} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </dialog>
  );
}

function WrittenReview({ review, label, chosen }) {
  const Icon = SOURCE_ICONS[review.source];
  return (
    <figure className={`review-paper rounded-2xl p-5 sm:p-6 ${chosen ? 'is-chosen' : ''}`}>
      <figcaption className="flex items-center gap-3">
        <span aria-hidden="true" className="review-initial grid h-10 w-10 shrink-0 place-items-center rounded-full text-base font-bold">
          {review.name[0]}
        </span>
        <span className="min-w-0 leading-snug">
          <span lang="en" className="block text-base font-bold">
            {review.name}
            {review.detail && <span className="text-sm font-medium text-[#7c4a14]"> · {review.detail}</span>}
          </span>
          <span className="flex items-center gap-1.5 text-xs font-medium text-[#7c4a14]">
            <Icon aria-hidden="true" className="h-3.5 w-3.5" />
            {label}
          </span>
        </span>
      </figcaption>
      <blockquote lang="en" style={{ textWrap: 'pretty' }} className="mt-4 space-y-3 text-base leading-body">
        {review.text.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </blockquote>
    </figure>
  );
}
