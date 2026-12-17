import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, LogIn } from 'lucide-react';
import { SITE_CONFIG } from '../data/teacherContent';

/** Fades and lifts its content in the first time it scrolls into view. */
export function Reveal({ as = 'div', delay = 0, className = '', children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ type: 'spring', duration: 0.8, bounce: 0, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// The big line rises into place, uncovered from the bottom up, then a band
// of light passes across it once, in reading order (see .story-glint)
const riseUp = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)', y: '0.35em' },
  shown: {
    clipPath: 'inset(0% 0% 0% 0%)',
    y: '0em',
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};
const catchLight = {
  hidden: { backgroundPosition: '100% 0%' },
  shown: {
    backgroundPosition: '0% 0%',
    transition: { delay: 0.6, duration: 1.8, ease: [0.45, 0, 0.55, 1] },
  },
};

/**
 * A chapter's one big line: Astro 11 in Sinhala, tight and balanced in
 * English. `tone` is "light" for white text on the night sky and "dark" for
 * the dark text at sunrise; it sets the colours the light passes through.
 * With reduced motion it is shown as it is, with no rise and no light.
 * It rises the first time it scrolls into view, unless the chapter passes
 * `show` to say when: then it rises while `show` is true and hides again
 * when it turns false (with reduced motion it only fades).
 */
export function BigLine({ id, isSi, tone = 'light', show, className = '', children }) {
  const reduceMotion = useReducedMotion();
  const classes = `${isSi ? 'font-display-si' : 'font-display-en'} font-extrabold leading-heading ${className}`;
  const timed = show !== undefined;
  if (reduceMotion) {
    const Heading = timed ? motion.h2 : 'h2';
    const fade = timed ? { initial: false, animate: { opacity: show ? 1 : 0 } } : {};
    return (
      <Heading id={id} style={{ textWrap: 'balance' }} className={classes} {...fade}>
        {children}
      </Heading>
    );
  }
  const timing = timed
    ? { animate: show ? 'shown' : 'hidden' }
    : { whileInView: 'shown', viewport: { once: true, margin: '0px 0px -10% 0px' } };
  return (
    <motion.h2
      id={id}
      style={{ textWrap: 'balance' }}
      className={classes}
      initial="hidden"
      {...timing}
    >
      {/* Room for Astro 11's tall and deep glyphs inside the clip that uncovers
          the line as it rises (the margin cancels the padding). Utilities, not
          story.css: Tailwind's reset would outrank a plain rule there. */}
      <motion.span variants={riseUp} className="block px-[0.08em] py-[0.22em] -mx-[0.08em] -my-[0.22em]">
        <motion.span variants={catchLight} className={`story-glint story-glint-${tone}`}>
          {children}
        </motion.span>
      </motion.span>
    </motion.h2>
  );
}

/** Join on WhatsApp + Student LMS, used at the start and at base camp. */
export function JoinButtons({ whatsapp, lms, className = '' }) {
  return (
    // Phones: one full-width button above the other, easy to reach and never
    // wrapping inside the button. From 480px they sit side by side.
    <div className={`flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center sm:gap-4 short:gap-3 ${className}`}>
      <a
        href={SITE_CONFIG.contacts.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-specular bg-gradient-whatsapp inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-4 max-[349px]:text-[0.9375rem] min-[350px]:px-6 short:px-4 text-base short:text-[0.9375rem] font-semibold text-white"
      >
        <MessageCircle aria-hidden="true" className="h-5 w-5" />
        <span>{whatsapp}</span>
      </a>
      <a
        href={SITE_CONFIG.lmsLoginUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 max-[349px]:text-[0.9375rem] min-[350px]:px-6 short:px-4 text-base short:text-[0.9375rem] font-semibold text-white md:backdrop-blur-md transition-colors hover:bg-white/20"
      >
        <LogIn aria-hidden="true" className="h-5 w-5" />
        <span>{lms}</span>
      </a>
    </div>
  );
}
