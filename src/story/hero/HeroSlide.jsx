import React, { createContext, useContext } from 'react';
import { motion } from 'framer-motion';
import { SLIDE_SECONDS } from './useHeroSlides';

const SlideState = createContext({ state: 'active', from: 1, first: true });

// Starts softly while the layer is still faint, so the travel itself is seen,
// then takes its time to settle
const GLIDE = [0.3, 0.2, 0.1, 1];
const FADE = [0.4, 0, 0.2, 1];
// The old screen has mostly gone before the new one shows, so there are never
// two of Sir at once
const OUT_SECONDS = 0.55;
const IN_DELAY = 0.3;
// Unseen, but still drawn: at 0 the browser would put off handing the photo to
// the graphics card until its first glide, and stutter
const UNSEEN = 0.001;

/**
 * One hero screen. All screens share one grid cell, so the hero keeps the
 * height of the tallest and the page below never jumps. The night sky behind
 * them stays still: only the layers (HeroLayer) on a screen move. A screen out
 * of view can't be focused, tapped or read out. With `park` it is also moved
 * off to the side once it has gone, which rests screen 1's 3D light.
 */
export default function HeroSlide({ index, count, slide, park = false, className = '', children }) {
  const active = index === slide.index;
  const leaving = index === slide.previous;
  const state = active ? 'active' : leaving ? 'leaving' : 'waiting';

  const away = park && !active;
  const place = { x: away ? '-110%' : '0%', transition: { duration: 0, delay: away && leaving ? OUT_SECONDS + 0.05 : 0 } };

  return (
    <motion.div
      role="group"
      aria-label={`${index + 1} / ${count}`}
      inert={active ? undefined : ''}
      initial={false}
      animate={place}
      className={`relative col-start-1 row-start-1 px-5 pb-20 pt-(--hero-top) sm:px-10 lg:pl-12 lg:pt-6 ${
        active ? '' : 'pointer-events-none'
      } ${className}`}
    >
      <SlideState.Provider value={{ state, from: slide.from, first: slide.previous === null }}>
        {children}
      </SlideState.Provider>
    </motion.div>
  );
}

/**
 * Part of a screen that moves as one. `drift` is how far it travels, in
 * hundredths of the screen's width, and `delay` how long it waits for the
 * layers before it: a far-travelling photo with the words close behind gives
 * the change its depth. With reduced motion the layers only fade.
 */
export function HeroLayer({ drift = 6, delay = 0, className = '', children, ...rest }) {
  const { state, from, first } = useContext(SlideState);

  let move = { opacity: UNSEEN, x: '0vw', transition: { duration: 0 } };
  if (state === 'active') {
    const wait = IN_DELAY + delay;
    move = first
      ? { opacity: 1, x: '0vw' }
      : {
          opacity: [UNSEEN, 1],
          x: [`${from * drift}vw`, '0vw'],
          transition: {
            opacity: { duration: 0.65, ease: FADE, delay: wait },
            x: { duration: SLIDE_SECONDS - wait, ease: GLIDE, delay: wait },
          },
        };
  } else if (state === 'leaving') {
    move = {
      opacity: UNSEEN,
      x: `${from * -0.4 * drift}vw`,
      transition: { duration: OUT_SECONDS, ease: FADE },
    };
  }

  return (
    <motion.div initial={false} animate={move} style={{ willChange: 'transform' }} className={className} {...rest}>
      {children}
    </motion.div>
  );
}
