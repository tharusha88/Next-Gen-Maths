import React, { useCallback, useRef, useState } from 'react';
import { ArrowUpRight, AudioLines, MessagesSquare, Quote } from 'lucide-react';
import { REVIEW_PICKS, REVIEWS } from '../../data/storyReviews';
import { Reveal } from '../StoryParts';
import ReviewsDialog from './ReviewsDialog';
import { HAS_VOICES } from './voices';
import './reviews.css';

// Looked up while drawing, not once up here: code that runs on its own would
// keep every review in the built site even while SHOW_REVIEWS is off
const nameOf = (id) => {
  const { name, detail } = REVIEWS.find((review) => review.id === id);
  return detail ? `${name} · ${detail}` : name;
};

/**
 * "In their own words": one short row of three reviews, in English on both
 * language versions. Each card opens the dialog at its full review; the button
 * beside the title opens all of them, voice notes included, so the page itself
 * stays short. Shown only when SHOW_REVIEWS allows.
 * On phones the cards are one row to swipe through (.swipe-row in mobile.css);
 * the next card peeks in to show there is more.
 */
export default function ReviewWall({ title, t, isSi }) {
  // What was tapped: the dialog grows out of it, and shows that person first
  const [opened, setOpened] = useState(null);
  const lastTapped = useRef(null);

  const open = (event, id = null) => {
    lastTapped.current = event.currentTarget;
    const box = event.currentTarget.getBoundingClientRect();
    setOpened({ id, x: box.left + box.width / 2, y: box.top + box.height / 2 });
  };
  const close = useCallback(() => {
    setOpened(null);
    lastTapped.current?.focus({ preventScroll: true });
  }, []);

  const OpenIcon = HAS_VOICES ? AudioLines : MessagesSquare;

  return (
    <div className="flex flex-col gap-5 sm:grid sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6">
      <Reveal as="h3" className="story-card-dawn justify-self-start self-start rounded-full px-5 py-2 text-2xl font-bold text-[#2a1606] sm:text-3xl">
        {title}
      </Reveal>

      <Reveal delay={0.1} className="order-last sm:order-none">
        <button
          type="button"
          onClick={(event) => open(event)}
          aria-haspopup="dialog"
          className="review-open group inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-5 text-base font-semibold text-white outline-none focus-visible:ring-4 focus-visible:ring-amber-300 sm:w-auto"
        >
          <OpenIcon aria-hidden="true" className="h-5 w-5 text-amber-300" />
          <span>{HAS_VOICES ? t.openAll : t.openAllWritten}</span>
        </button>
      </Reveal>

      <ul className="swipe-row sm:col-span-2 sm:grid sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {REVIEW_PICKS.map((pick, i) => (
          <Reveal as="li" key={pick.id} delay={0.05 * i} className="last:sm:max-lg:hidden">
            <figure className="story-card-dawn review-pick relative flex h-full flex-col rounded-3xl p-5 sm:p-6">
              <Quote aria-hidden="true" className="h-5 w-5 text-amber-600" />
              <blockquote lang="en" style={{ textWrap: 'pretty' }} className="mt-2.5 text-base leading-body text-[#2a1606]">
                “{pick.quote}”
              </blockquote>
              <figcaption className="mt-auto flex items-center justify-between gap-3 pt-3 text-sm font-semibold text-[#7c4a14]">
                <span lang="en">{nameOf(pick.id)}</span>
                {/* The button covers the whole card */}
                <button
                  type="button"
                  onClick={(event) => open(event, pick.id)}
                  aria-haspopup="dialog"
                  className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full bg-amber-300/50 text-[#7c4a14] outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-4 focus-visible:after:ring-amber-500"
                >
                  <span className="sr-only">{t.more}: {nameOf(pick.id)}</span>
                  <ArrowUpRight aria-hidden="true" className="review-pick-arrow h-4 w-4" />
                </button>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>

      <ReviewsDialog opened={opened} onClose={close} title={title} t={t} isSi={isSi} />
    </div>
  );
}
