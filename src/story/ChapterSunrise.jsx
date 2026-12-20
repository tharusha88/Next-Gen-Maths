import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { SHOW_REVIEWS } from '../data/storyReviews';
import { SUMMIT_REACHED, useStoryPosition } from './storyPosition';
import { BigLine, Reveal } from './StoryParts';
import SirVideo from './SirVideo';
import ReviewWall from './reviews/ReviewWall';

/**
 * Chapter 5, Sunrise (gold dawn). The sun clears the summit and the page
 * turns gold, so this chapter's words are dark. Sir's quote, his video and
 * the students' and parents' own words.
 */
export default function ChapterSunrise({ t, isSi, name }) {
  const atSummit = useAtSummit();
  const sectionRef = useRef(null);
  const lag = useSlowerWords(sectionRef);
  return (
    <section
      ref={sectionRef}
      id="sunrise"
      data-chapter="sunrise"
      aria-labelledby="sunrise-title"
      className="relative z-10 px-5 pb-(--chapter-pad) pt-12 sm:px-10 sm:pt-16 lg:px-12"
    >
      <div className="mx-auto max-w-[90rem]">
        {/* Tall enough that the student stands on the summit, in view, for over
            half a screen of scrolling before Sir's quote and video cover it */}
        <div className="mx-auto min-h-[calc(114vh-8rem)] lg:min-h-[calc(104vh-8rem)] max-w-3xl text-center">
          <motion.div style={{ y: lag }}>
            {/* Capped by the screen's height too: on a short laptop screen the
                full size would reach down to the student on the summit */}
            <BigLine tone="dark" id="sunrise-title" isSi={isSi} show={atSummit} className="text-[length:min(3rem,13vw)] text-[#2a1606] sm:text-[length:min(4.5rem,11vh)] lg:text-[length:min(6rem,11vh)]">
              {t.bigLine}
            </BigLine>
            <motion.p
              initial={false}
              animate={atSummit ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ type: 'spring', duration: 0.8, bounce: 0, delay: atSummit ? 0.35 : 0 }}
              style={{ textWrap: 'balance' }}
              className={`mt-4 ${isSi ? 'text-base' : 'text-lg'} font-semibold leading-body text-[#4a2a0c] sm:mt-6 sm:text-[length:min(1.5rem,3.2vh)]`}
            >
              {t.whyTeach}
            </motion.p>
          </motion.div>
        </div>

        {/* Equal columns with a wide middle: the sun and the student on the
            summit, both at the centre of the screen, show between the cards */}
        <div className="mt-8 grid items-center gap-6 sm:gap-10 lg:grid-cols-2 lg:gap-40 xl:gap-[22vw] 2xl:gap-88">
          <Reveal as="figure" className="story-card-dawn rounded-3xl p-6 sm:p-9">
            <blockquote
              style={{ textWrap: 'pretty' }}
              className={`${isSi ? 'text-lg' : 'font-math text-2xl italic'} leading-body text-[#2a1606]`}
            >
              {t.quote}
            </blockquote>
            <figcaption className="mt-5 text-sm font-semibold text-[#7c4a14]">— {name}</figcaption>
          </Reveal>

          <Reveal delay={0.1} className="short:mx-auto short:w-full short:max-w-md">
            <SirVideo title={t.videoTitle} button={t.videoButton} captionsNote={t.videoCaptions} isSi={isSi} />
          </Reveal>
        </div>

        {SHOW_REVIEWS && (
          <div id="reviews" className="mx-auto mt-(--block-gap) max-w-6xl">
            <ReviewWall title={t.reviewsTitle} t={t.reviews} isSi={isSi} />
          </div>
        )}
      </div>
    </section>
  );
}

// "Now I understand." and the line under it wait until the student reaches
// the summit. By then the mountain has sunk below where they sit; before,
// they would rise over the dark mountain, where dark words can't be read.
// Scrolling back down the mountain hides them again.
function useAtSummit() {
  const position = useStoryPosition();
  const [atSummit, setAtSummit] = useState(() => position.get() >= SUMMIT_REACHED);
  useMotionValueEvent(position, 'change', (value) => setAtSummit(value >= SUMMIT_REACHED));
  return atSummit;
}

// Once they appear, the words drift up more slowly than the page, so they
// stay with the student on the summit a little longer: about 70% of the
// scroll speed at first, easing back to the page's own speed over one screen
// of scrolling. The lag only grows, so the words never move back towards the
// summit. None with reduced motion.
const LAG = ['0vh', '15vh'];
const easeOut = (t) => 1 - (1 - t) * (1 - t);
function useSlowerWords(sectionRef) {
  const reduceMotion = useReducedMotion();
  // 0 when the chapter's top is 35% down the screen (the words appear about
  // then), 1 one screen of scrolling later
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 0.35', 'start -0.65'] });
  const lag = useTransform(scrollYProgress, [0, 1], LAG, { ease: easeOut });
  return reduceMotion ? 0 : lag;
}
