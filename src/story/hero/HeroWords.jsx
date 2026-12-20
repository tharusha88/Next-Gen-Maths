import React from 'react';
import { JoinButtons } from '../StoryParts';
import { HeroLayer } from './HeroSlide';
import HeroStats from './HeroStats';

/**
 * The words of hero screens 3 and 4: a two-line headline, who Sir is, a line
 * under it and the buttons. Screen 4 passes its own words (DriveQuote.jsx) as
 * `children` in place of the first three. Phones and tablets get the grades and
 * figures of screen 1 again below the buttons. Placed by hero.css, like screen 2's.
 */
export default function HeroWords({ t, join, isSi, children }) {
  return (
    <HeroLayer
      drift={9}
      delay={0.12}
      className="story-classroom-words relative mx-auto flex w-full max-w-[100rem] flex-col items-start lg:min-h-[calc(100vh-12rem)] lg:justify-center"
    >
      <p className="story-hero-brand text-gradient-quantum font-display-en text-xl font-bold sm:text-2xl">{join.brand}</p>
      {children ?? (
        <>
          <h2
            className={`${
              isSi
                ? 'font-display-si text-[length:min(2rem,8.6vw)] lg:text-[length:min(3.75rem,3.9vw,9vh)]'
                : 'font-display-en text-[length:min(2.25rem,9.6vw)] lg:text-[length:min(4.5rem,4.5vw,10.5vh)]'
            } mt-3.5 font-extrabold leading-heading text-white sm:text-5xl short:text-4xl lg:mt-0`}
          >
            {t.lines.map((line, i) => (
              <span key={i} className="block whitespace-nowrap">
                {line}
              </span>
            ))}
          </h2>
          {/* Who he is, as on screen 1 */}
          <p className="mt-3 text-[length:min(1rem,4.15vw)] text-slate-300 sm:text-lg lg:mt-5 lg:text-xl">
            <span className="font-semibold text-white">{join.name}</span>
            <span className="text-slate-500"> · </span>
            <span>{join.role}</span>
          </p>
          <p className="mt-1 text-base text-slate-300 sm:text-lg lg:mt-2 lg:text-xl">{t.sub}</p>
        </>
      )}
      <JoinButtons whatsapp={join.whatsapp} lms={join.lms} className="mt-4 w-full lg:mt-9" />
      <p className="mt-6 inline-flex rounded-2xl border border-cyan-300/25 bg-cyan-300/10 px-4 py-1.5 text-xs font-semibold text-cyan-100 sm:rounded-full sm:text-sm lg:hidden">
        {join.topLine}
      </p>
      <HeroStats stats={join.stats} className="mt-3 lg:hidden" />
    </HeroLayer>
  );
}
