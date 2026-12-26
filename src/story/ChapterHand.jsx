import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/teacherContent';
import AboutBioModal from './AboutBioModal';
import { BigLine, Reveal } from './StoryParts';
import { useClimbFade } from './useClimbFade';

/**
 * Chapter 3, A hand held out (night, first glow). Sir's portrait stays put on
 * one side while the words move past it; behind, the first stretch of the
 * path up the mountain lights. Keeps the id "about" the nav links to.
 *
 * The portrait passes in front of the mountain, so it clears where the student
 * is climbing behind it (useClimbFade) and is whole again once above them.
 */
export default function ChapterHand({ t, isSi }) {
  const portrait = SITE_CONFIG.teacherAboutPhoto;
  const bioModalRef = useRef(null);
  const portraitRef = useClimbFade();

  return (
    <section
      id="about"
      data-chapter="hand"
      aria-labelledby="hand-title"
      className="relative z-10 px-5 py-(--chapter-pad) sm:px-10 lg:px-12"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-8 short:grid-cols-[12rem_1fr] lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div ref={portraitRef} className="lg:sticky lg:top-28">
          <Reveal className="relative mx-auto w-full max-w-[15rem] sm:max-w-sm">
            <span
              aria-hidden="true"
              className="story-photo-rise absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_40%,rgba(253,224,71,0.22),transparent_70%)]"
            />
            <picture className="story-photo-rise relative block overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              {/* Shown 240px wide on phones: they get the small copy */}
              <source
                type="image/webp"
                media="(max-width: 639px), (max-width: 1023px) and (max-height: 500px)"
                srcSet={portrait.replace(/\.jpe?g$/i, '-sm.webp')}
              />
              <source type="image/webp" srcSet={portrait.replace(/\.jpe?g$/i, '.webp')} />
              <img
                src={portrait}
                alt={isSi ? 'සශික දහනායක' : 'Sashika Dahanayake at his desk, smiling'}
                width="896"
                height="1200"
                loading="lazy"
                className="h-auto w-full"
              />
            </picture>
          </Reveal>
        </div>

        <div className="space-y-6 sm:space-y-8 lg:pt-3">
          <BigLine id="hand-title" isSi={isSi} className="text-4xl text-white sm:text-5xl lg:text-6xl">
            {t.bigLine}
          </BigLine>

          <Reveal as="p" style={{ textWrap: 'pretty' }} className="text-xl leading-body text-slate-100 sm:text-2xl">
            {t.message}
          </Reveal>

          <Reveal
            as="p"
            style={{ textWrap: 'pretty' }}
            className="border-l-2 border-amber-300/60 pl-5 text-base leading-body text-slate-300 sm:text-lg"
          >
            {t.journey}
          </Reveal>

          {/* The English university line is the longest: its card is the widest */}
          <ul className={`grid gap-3 ${isSi ? 'sm:grid-cols-3' : 'sm:grid-cols-[1fr_1.6fr_1.1fr]'}`}>
            {t.facts.map((fact, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', duration: 0.7, bounce: 0, delay: 0.1 * i }}
                className="flex items-start gap-3 rounded-2xl glass-surface p-4 text-sm font-semibold leading-body text-slate-100"
              >
                <Sparkles aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span className="text-pretty">{fact}</span>
              </motion.li>
            ))}
          </ul>

          <Reveal className="pt-1">
            <button
              type="button"
              onClick={() => bioModalRef.current?.open()}
              className="group inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-2xl border border-cyan-400/30 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-cyan-200 shadow-lg md:backdrop-blur-md outline-none transition-colors hover:border-cyan-300/60 hover:bg-slate-900/95 hover:text-white focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-base"
              style={{ boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.14)' }}
            >
              <BookOpen aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-300" />
              <span>{t.readMoreBtn}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-amber-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </Reveal>
        </div>
      </div>

      <AboutBioModal ref={bioModalRef} bio={t.bioModal} isSi={isSi} />
    </section>
  );
}
