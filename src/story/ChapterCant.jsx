import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BigLine } from './StoryParts';

const HIDDEN = { opacity: 0, y: 24 };
const SHOWN = { opacity: 1, y: 0 };

/**
 * Chapter 2, "I can't" (deep night), most of a screen. Its words arrive together
 * the first time they come into view: the big line rises, then the line about
 * the mountain and the notes for students and parents fade up as one. They
 * don't wait for more scrolling: lines that filled in bit by bit with the
 * scroll sat half-faded for a while and looked like a page still loading.
 */
export default function ChapterCant({ t, isSi }) {
  const ref = useRef(null);
  const shown = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });

  return (
    <section
      id="cant"
      data-chapter="cant"
      aria-labelledby="cant-title"
      className="story-screen-most relative z-10 flex items-center px-5 py-(--chapter-pad) sm:px-10"
    >
      <div ref={ref} className="mx-auto max-w-3xl text-center">
        <BigLine id="cant-title" isSi={isSi} show={shown} className="text-5xl text-white sm:text-7xl lg:text-8xl">
          {t.bigLine}
        </BigLine>
        <motion.div
          initial={false}
          animate={shown ? SHOWN : HIDDEN}
          transition={{ type: 'spring', duration: 0.8, bounce: 0, delay: shown ? 0.3 : 0 }}
        >
          <p style={{ textWrap: 'balance' }} className="mt-6 text-xl font-semibold leading-body text-slate-100 sm:text-2xl">
            {t.mountain}
          </p>
          <div className="mt-8 grid gap-4 text-left sm:grid-cols-2">
            <p className="rounded-2xl glass-surface p-5 text-base leading-body text-slate-200">{t.students}</p>
            <p className="rounded-2xl glass-surface p-5 text-base leading-body text-slate-200">{t.parents}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
