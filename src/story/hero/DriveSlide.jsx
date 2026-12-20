import React, { useEffect, useRef } from 'react';
import { HeroLayer } from './HeroSlide';
import HeroWords from './HeroWords';
import DriveQuote from './DriveQuote';

const IMAGES = `${import.meta.env.BASE_URL}images/`;
const SMALL = '(max-width: 767px), (max-width: 1023px) and (max-height: 500px)';

/**
 * Hero screen 4: Sir at the wheel at night. His photo is cooled to night and
 * its window cut out (tools/scenery/hero-drive.py), so the page's own stars
 * shine through it; the photo's skyline, with its lights on, glides slowly by
 * behind the glass (drive.css). The pictures are fetched once `load` is true,
 * and the skyline rests while `moving` is false.
 */
export default function DriveSlide({ t, join, isSi, load, moving, onReady }) {
  const stage = useRef(null);

  // Decode both pictures now, not in the middle of their first glide
  useEffect(() => {
    if (!load) return undefined;
    let here = true;
    const pictures = [...stage.current.querySelectorAll('img')].map((img) => img.decode().catch(() => {}));
    Promise.all(pictures).then(() => here && onReady());
    return () => {
      here = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load]);

  return (
    <>
      <HeroLayer drift={20} aria-hidden="true" className="story-drive-photo pointer-events-none absolute">
        <div ref={stage} className="relative h-full w-full">
          {load && (
            <>
              <picture>
                <source type="image/webp" media={SMALL} srcSet={`${IMAGES}hero-drive-city-sm.webp`} />
                {/* A browser without WebP has the city in hero-drive.jpg already */}
                <source type="image/webp" srcSet={`${IMAGES}hero-drive-city.webp`} />
                <img
                  src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
                  alt=""
                  className={`drive-city absolute inset-0 h-full w-full max-w-none ${moving ? '' : 'is-resting'}`}
                />
              </picture>
              <picture>
                <source type="image/webp" media={SMALL} srcSet={`${IMAGES}hero-drive-sm.webp`} />
                <source type="image/webp" srcSet={`${IMAGES}hero-drive.webp`} />
                <img
                  src={`${IMAGES}hero-drive.jpg`}
                  alt=""
                  width="1440"
                  height="720"
                  fetchpriority="low"
                  className="absolute inset-0 h-full w-full max-w-none"
                />
              </picture>
            </>
          )}
        </div>
      </HeroLayer>

      <HeroWords join={join}>
        <DriveQuote t={t} name={join.name} isSi={isSi} />
      </HeroWords>
    </>
  );
}
