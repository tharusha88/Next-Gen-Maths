import React from 'react';
import { JoinButtons } from '../StoryParts';
import { HeroLayer } from './HeroSlide';
import HeroStats from './HeroStats';

const IMAGES = `${import.meta.env.BASE_URL}images/`;

/**
 * Hero screen 2: Sir at his desk. He is cut out of his classroom photo, with
 * only a trace of the chalk around him (tools/scenery/hero-classroom.py), so
 * the same stars shine behind him as behind screen 1. Wide screens: words on
 * the left, Sir on the right. Phones and tablets: Sir above, words below,
 * and the grades and figures of screen 1 again under them.
 * The photo is fetched once `loadPhoto` is true.
 */
export default function ClassroomSlide({ t, name, brand, join, isSi, loadPhoto, onPhotoReady }) {
  return (
    <>
      <HeroLayer drift={24} aria-hidden="true" className="story-classroom-photo pointer-events-none absolute">
        <span className="story-classroom-glow absolute" />
        {loadPhoto && (
          <picture>
            <source
              type="image/webp"
              media="(max-width: 767px), (max-width: 1023px) and (max-height: 500px)"
              srcSet={`${IMAGES}hero-classroom-sm.webp`}
            />
            <source type="image/webp" srcSet={`${IMAGES}hero-classroom.webp`} />
            <img
              src={`${IMAGES}hero-classroom.jpg`}
              alt=""
              width="1632"
              height="908"
              fetchpriority="low"
              decoding="async"
              onLoad={(event) => {
                // Decode it now, not in the middle of its first glide
                event.currentTarget.decode().then(onPhotoReady, onPhotoReady);
              }}
              className="relative h-full w-full max-w-none"
            />
          </picture>
        )}
      </HeroLayer>

      {/* Below lg the words start at the desk (--photo-h, see hero.css) */}
      <HeroLayer
        drift={9}
        delay={0.12}
        className="story-classroom-words relative mx-auto flex w-full max-w-[100rem] flex-col items-start lg:min-h-[calc(100vh-12rem)] lg:justify-center"
      >
        <p className="story-hero-brand text-gradient-quantum font-display-en text-xl font-bold sm:text-2xl">{brand}</p>
        {/* On wide screens the English name takes two lines, like the headline
            on screen 1; the Sinhala name is short enough for one */}
        <h2
          className={`${
            isSi ? 'font-display-si whitespace-nowrap' : 'font-display-en lg:w-min'
          } mt-3.5 text-[length:min(2.25rem,10.4vw)] font-extrabold leading-heading text-white sm:text-5xl short:text-4xl lg:mt-0 lg:text-[length:min(5.5rem,5.6vw,12vh)]`}
        >
          {name}
        </h2>
        <p className="mt-2 font-display-en text-lg font-bold text-cyan-100 sm:text-2xl lg:mt-5 lg:text-3xl">{t.subject}</p>
        <p className="text-base lg:mt-1 text-slate-300 sm:text-lg lg:text-xl">{t.medium}</p>
        <JoinButtons whatsapp={join.whatsapp} lms={join.lms} className="mt-4 w-full lg:mt-9" />
        {/* Under the phone's fold on both screens, so nothing jumps between them */}
        <p className="mt-6 inline-flex rounded-2xl border border-cyan-300/25 bg-cyan-300/10 px-4 py-1.5 text-xs font-semibold text-cyan-100 sm:rounded-full sm:text-sm lg:hidden">
          {join.topLine}
        </p>
        <HeroStats stats={join.stats} className="mt-3 lg:hidden" />
      </HeroLayer>
    </>
  );
}
