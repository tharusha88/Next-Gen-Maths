import React, { useEffect, useRef, useState } from 'react';
import { JoinButtons } from '../StoryParts';
import { HeroLayer } from './HeroSlide';
import HeroStats from './HeroStats';
import { StoneWord } from './SummitDust';

const IMAGES = `${import.meta.env.BASE_URL}images/`;
// Keep the show standing until the screen has faded out
const LEAVE_MS = 700;

/**
 * Hero screen 3: Sir on the summit, cut out of his photo
 * (tools/scenery/hero-summit.py) so the page's stars shine behind him, with
 * the word MATHS rising out of the dust at his back. Words and layout follow
 * screen 2. The pictures are fetched once `load` is true; the burst plays each
 * time the screen comes up, and rests while `moving` is false.
 */
export default function SummitSlide({ t, brand, join, isSi, load, active, moving, onReady }) {
  const stage = useRef(null);
  const [ready, setReady] = useState(false);
  const [live, setLive] = useState(false);

  // Decode every picture now, not in the middle of the burst
  useEffect(() => {
    if (!load) return undefined;
    let here = true;
    const pictures = [...stage.current.querySelectorAll('img')].map((img) => img.decode().catch(() => {}));
    Promise.all(pictures).then(() => {
      if (!here) return;
      setReady(true);
      onReady();
    });
    return () => {
      here = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load]);

  useEffect(() => {
    if (active) {
      setLive(ready);
      return undefined;
    }
    const timer = window.setTimeout(() => setLive(false), LEAVE_MS);
    return () => window.clearTimeout(timer);
  }, [active, ready]);

  return (
    <>
      <HeroLayer drift={18} aria-hidden="true" className="story-summit-photo pointer-events-none absolute">
        <div ref={stage} className={`summit-stage relative h-full w-full ${live ? 'is-live' : ''} ${moving ? '' : 'is-resting'}`}>
          <span className="summit-glow absolute" />
          {load && (
            <>
              <StoneWord />
              <picture>
                <source
                  type="image/webp"
                  media="(max-width: 767px), (max-width: 1023px) and (max-height: 500px)"
                  srcSet={`${IMAGES}hero-summit-sm.webp`}
                />
                <source type="image/webp" srcSet={`${IMAGES}hero-summit.webp`} />
                <img
                  src={`${IMAGES}hero-summit.jpg`}
                  alt=""
                  width="1272"
                  height="1290"
                  fetchpriority="low"
                  className="summit-sir absolute max-w-none"
                />
              </picture>
            </>
          )}
        </div>
      </HeroLayer>

      <HeroLayer
        drift={9}
        delay={0.12}
        className="story-classroom-words relative mx-auto flex w-full max-w-[100rem] flex-col items-start lg:min-h-[calc(100vh-9rem)] lg:justify-center"
      >
        <p className="story-hero-brand text-gradient-quantum font-display-en text-xl font-bold sm:text-2xl">{brand}</p>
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
        <p className="mt-2 text-base text-slate-300 sm:text-lg lg:mt-5 lg:text-xl">{t.sub}</p>
        <JoinButtons whatsapp={join.whatsapp} lms={join.lms} className="mt-4 w-full lg:mt-9" />
        <p className="mt-6 inline-flex rounded-2xl border border-cyan-300/25 bg-cyan-300/10 px-4 py-1.5 text-xs font-semibold text-cyan-100 sm:rounded-full sm:text-sm lg:hidden">
          {join.topLine}
        </p>
        <HeroStats stats={join.stats} className="mt-3 lg:hidden" />
      </HeroLayer>
    </>
  );
}
