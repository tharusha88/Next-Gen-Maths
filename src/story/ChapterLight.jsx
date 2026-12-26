import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '../data/teacherContent';
import { JoinButtons } from './StoryParts';
import HeroOrb from './orb/HeroOrb';
import HeroSlide, { HeroLayer } from './hero/HeroSlide';
import HeroControls from './hero/HeroControls';
import ClassroomSlide from './hero/ClassroomSlide';
import SummitSlide from './hero/SummitSlide';
import DriveSlide from './hero/DriveSlide';
import HeroStats from './hero/HeroStats';
import { useHeroSlides } from './hero/useHeroSlides';
import { useFarAway } from './hero/useFarAway';

const SLIDE_COUNT = 4;

/**
 * Chapter 1, The Light (night). Sir holds the light; everything a visitor in
 * a hurry needs is on this first screen. The entrance plays once the language
 * page and maths question are done (`ready`), not hidden behind them.
 * Three more screens, Sir in the classroom, on the summit and at the wheel,
 * glide in from the right (hero/).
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
  const [photoIn, setPhotoIn] = useState(false);
  const onPhotoLoad = (event) => {
    setCutout(!/\.jpe?g($|\?)/i.test(event.currentTarget.currentSrc));
    setPhotoIn(true);
  };

  // The screens start changing once the second one's photo is there to show
  const [classroomReady, setClassroomReady] = useState(false);
  const [summitReady, setSummitReady] = useState(false);
  const [driveReady, setDriveReady] = useState(false);
  const { sectionRef, slide, show, onScreen, paused, setPaused, canPlay, handlers } = useHeroSlides({
    count: SLIDE_COUNT,
    loaded: summitReady ? (driveReady ? 4 : 3) : 2,
    ready: ready && classroomReady,
  });

  const far = useFarAway(sectionRef);

  // The second photo waits until the first screen is up, so on a slow phone it
  // never competes with it, or comes at once when someone swipes ahead
  const [loadClassroom, setLoadClassroom] = useState(false);
  useEffect(() => {
    if (!shown || !photoIn) return undefined;
    const timer = window.setTimeout(() => setLoadClassroom(true), 2000);
    return () => window.clearTimeout(timer);
  }, [shown, photoIn]);

  return (
    <section
      ref={sectionRef}
      {...handlers}
      data-chapter="light"
      aria-labelledby="light-title"
      className={`story-screen relative z-10 grid touch-pan-y touch-pinch-zoom grid-cols-[minmax(0,1fr)] ${far ? 'is-far' : ''}`}
    >
      <HeroSlide index={0} count={SLIDE_COUNT} slide={slide} park className="lg:pr-4">
        <HeroLayer drift={14}>
        {/* Words hug the left: the two-line headline, then who he is, the
            buttons and the proof. On wide screens Sir stands large on the
            right, rising beside the headline. On phones and tablets he comes
            first, above the words: hero.css sets the order there. */}
        <div className="story-hero-light relative mx-auto w-full max-w-[100rem]">
          <div className="story-hero-words relative z-10 lg:space-y-5">
            <motion.p
              custom={0}
              variants={rise}
              initial="hidden"
              animate={state}
              className="story-hero-topline inline-flex self-start rounded-2xl border border-cyan-300/25 bg-cyan-300/10 px-4 py-1.5 text-xs font-semibold text-cyan-100 sm:rounded-full sm:text-sm"
            >
              {t.topLine}
            </motion.p>

            <motion.p
              custom={1}
              variants={rise}
              initial="hidden"
              animate={state}
              className="story-hero-brand text-gradient-quantum font-display-en text-xl font-bold sm:text-2xl"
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
              } mt-2 lg:mt-0 text-[length:min(2.25rem,10.4vw)] font-extrabold leading-heading text-white sm:text-5xl short:text-4xl lg:text-[length:min(5.5rem,5.6vw,12vh)]`}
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
          <div className="story-hero-words relative z-10 lg:mt-5 lg:flex lg:flex-col lg:max-w-[34rem] lg:pt-3">
            <motion.p
              custom={3}
              variants={rise}
              initial="hidden"
              animate={state}
              className="mt-3 text-[length:min(1rem,4.15vw)] text-slate-300 lg:mt-0"
            >
              <span className="font-semibold text-white">{t.name}</span>
              <span className="text-slate-500"> · </span>
              <span>{t.role}</span>
            </motion.p>

            <motion.div custom={4} variants={rise} initial="hidden" animate={state} className="mt-4 lg:mt-6">
              <JoinButtons whatsapp={t.whatsapp} lms={t.lms} />
            </motion.div>

            <motion.div
              custom={5}
              variants={rise}
              initial="hidden"
              animate={state}
              className="story-hero-stats mt-3 lg:mt-10"
            >
              <HeroStats stats={t.stats} />
            </motion.div>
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
            className="story-hero-photo lg:absolute lg:-top-6 lg:right-0 lg:w-[min(44rem,calc((100vh_-_6rem)*0.8047),38vw)]"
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
        </HeroLayer>
      </HeroSlide>

      <HeroSlide index={1} count={SLIDE_COUNT} slide={slide} className="lg:pr-12">
        <ClassroomSlide
          t={t.classroom}
          name={t.name}
          brand={t.brand}
          join={t}
          isSi={isSi}
          loadPhoto={loadClassroom || slide.index === 1}
          onPhotoReady={() => setClassroomReady(true)}
        />
      </HeroSlide>

      {/* Its pictures wait for the second screen's */}
      <HeroSlide index={2} count={SLIDE_COUNT} slide={slide} className="lg:pr-12">
        <SummitSlide
          t={t.summit}
          join={t}
          isSi={isSi}
          load={classroomReady || slide.index === 2}
          active={slide.index === 2}
          moving={onScreen}
          onReady={() => setSummitReady(true)}
        />
      </HeroSlide>

      <HeroSlide index={3} count={SLIDE_COUNT} slide={slide} className="lg:pr-12">
        <DriveSlide
          t={t.drive}
          join={t}
          isSi={isSi}
          load={summitReady || slide.index === 3}
          moving={onScreen && slide.index === 3}
          onReady={() => setDriveReady(true)}
        />
      </HeroSlide>

      <HeroControls
        count={SLIDE_COUNT}
        index={slide.index}
        onShow={show}
        paused={paused}
        onTogglePause={() => setPaused((value) => !value)}
        canPlay={canPlay}
        isSi={isSi}
      />

      <motion.a
        href="#cant"
        initial={{ opacity: 0 }}
        animate={{ opacity: shown ? 1 : 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-5 left-1/2 lg:left-[40%] z-20 inline-flex min-h-11 -translate-x-1/2 flex-col items-center gap-1 whitespace-nowrap px-4 text-xs font-medium text-slate-300 hover:text-white sm:text-sm"
      >
        <span>{t.scrollHint}</span>
        <ChevronDown aria-hidden="true" className="story-hint-arrow h-5 w-5" />
      </motion.a>
    </section>
  );
}
