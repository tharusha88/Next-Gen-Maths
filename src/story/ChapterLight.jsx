import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '../data/teacherContent';
import { JoinButtons } from './StoryParts';
import HeroOrb from './orb/HeroOrb';

/**
 * Chapter 1, The Light (night). Sir holds the light; everything a visitor in
 * a hurry needs is on this first screen. The entrance plays once the language
 * page and maths question are done (`ready`), not hidden behind them.
 */
const rise = {
  hidden: { opacity: 0, y: 28 },
  shown: (i) => ({
    opacity: 1,
    y: 0,
    transition: { type: 'spring', duration: 0.9, bounce: 0, delay: 0.12 * i },
  }),
};

export default function ChapterLight({ t, isSi, ready }) {
  // Latch: reopening the language page later must not hide the hero again
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (ready) setShown(true);
  }, [ready]);
  const state = shown ? 'shown' : 'hidden';
  const photo = SITE_CONFIG.teacherPhoto;
  // Sir cut out of the studio backdrop, so he stands in the night sky. A
  // browser without WebP gets the original photo, faded at its edges instead.
  const cutoutPhoto = photo.replace(/\.jpe?g$/i, '-cutout.webp');
  const [cutout, setCutout] = useState(true);
  const onPhotoLoad = (event) => setCutout(!/\.jpe?g($|\?)/i.test(event.currentTarget.currentSrc));

  return (
    <section
      data-chapter="light"
      aria-labelledby="light-title"
      className="story-screen relative z-10 flex flex-col justify-start px-6 pb-20 pt-6 sm:px-10 lg:pl-12 lg:pr-4"
    >
      {/* Words hug the left: the two-line headline, then who he is, the
          buttons and the proof. On wide screens Sir stands large on the
          right, rising beside the headline. */}
      <div className="relative mx-auto w-full max-w-[100rem]">
        <div className="relative z-10 space-y-5">
          <motion.p
            custom={0}
            variants={rise}
            initial="hidden"
            animate={state}
            className="inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-1.5 text-xs font-semibold text-cyan-100 sm:text-sm"
          >
            {t.topLine}
          </motion.p>

          <motion.p
            custom={1}
            variants={rise}
            initial="hidden"
            animate={state}
            className="text-gradient-quantum font-display-en text-xl font-bold sm:text-2xl"
          >
            {t.brand}
          </motion.p>

          {/* The headline sits on the left, one line per entry in t.tagline */}
          <motion.h1
            id="light-title"
            custom={2}
            variants={rise}
            initial="hidden"
            animate={state}
            className={`astro-display ${
              isSi ? 'font-display-si' : 'font-display-en'
            } text-4xl font-extrabold leading-heading text-white sm:text-5xl lg:text-[length:min(5.5rem,5.6vw,12vh)]`}
          >
            {t.tagline.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </motion.h1>
        </div>

        {/* Three groups, each further from the last: who he is, what to do
            (the buttons), then the proof. The extra room above the stats also
            clears the WhatsApp button's glow. */}
        <div className="relative z-10 mt-5 flex flex-col lg:max-w-[34rem] lg:pt-3">
          <motion.p custom={3} variants={rise} initial="hidden" animate={state} className="text-base text-slate-300">
            <span className="font-semibold text-white">{t.name}</span>
            <span className="text-slate-500"> · </span>
            <span>{t.role}</span>
          </motion.p>

          <motion.div custom={4} variants={rise} initial="hidden" animate={state} className="mt-6">
            <JoinButtons whatsapp={t.whatsapp} lms={t.lms} />
          </motion.div>

          <motion.ul
            custom={5}
            variants={rise}
            initial="hidden"
            animate={state}
            className="mt-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-3 sm:mt-10 sm:gap-4"
          >
            {t.stats.map((stat) => (
              <li key={stat.value} className="flex items-baseline gap-3 rounded-2xl glass-surface p-3 min-[420px]:block sm:p-5">
                <span className="block font-display-en text-2xl font-extrabold leading-none text-gradient-quantum sm:text-3xl">
                  {stat.value}
                </span>
                <span className="block text-xs min-[420px]:mt-2.5 leading-body text-slate-300 sm:text-sm">{stat.label}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Sir and the light. The orb in the photo sits 29% across and 62%
            down; HeroOrb lays its glow, or the 3D orb, exactly over it. The
            cut-out keeps the photo's size, so the orb lines up with either.
            On wide screens he stands from the top line down to the fold:
            his height is the screen less the top bar, his width follows the
            photo's 824 × 1024 shape, and 38vw keeps him clear of the words. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={shown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
          transition={{ type: 'spring', duration: 1.4, bounce: 0, delay: 0.2 }}
          className="relative mx-auto mt-10 w-full max-w-sm sm:max-w-md lg:absolute lg:-top-6 lg:right-0 lg:mx-0 lg:mt-0 lg:w-[min(44rem,calc((100vh_-_6rem)*0.8047),38vw)] lg:max-w-none"
        >
          <picture className={`${cutout ? 'story-photo-cutout' : 'story-photo-fade'} block`}>
            <source type="image/webp" srcSet={cutoutPhoto} />
            <img
              src={photo}
              alt={isSi ? 'සශික දහනායක' : 'Sashika Dahanayake holding a glowing light in his hands'}
              width="824"
              height="1024"
              fetchpriority="high"
              onLoad={onPhotoLoad}
              className="h-auto w-full"
            />
          </picture>
          <HeroOrb active={shown} />
        </motion.div>
      </div>

      <motion.a
        href="#cant"
        initial={{ opacity: 0 }}
        animate={{ opacity: shown ? 1 : 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-5 left-1/2 inline-flex min-h-11 -translate-x-1/2 flex-col items-center gap-1 px-4 text-xs font-medium text-slate-300 hover:text-white sm:text-sm"
      >
        <span>{t.scrollHint}</span>
        <ChevronDown aria-hidden="true" className="story-hint-arrow h-5 w-5" />
      </motion.a>
    </section>
  );
}
