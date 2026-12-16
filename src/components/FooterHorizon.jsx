import React from 'react';
import './footerHorizon.css';

// BASE_URL so the photo is found when the site is served from a sub-folder
const PHOTO = `${import.meta.env.BASE_URL}images/footer-climbers`;

/**
 * The footer's background: the climbers at sunrise, melting up into the sky
 * of the page and down into the footer's navy. Decoration only; the picture
 * is made by tools/scenery/footer-photo.py.
 */
export default function FooterHorizon() {
  return (
    <div aria-hidden="true" className="footer-horizon">
      <picture>
        <source media="(max-width: 767px)" srcSet={`${PHOTO}-sm.webp`} />
        <img
          src={`${PHOTO}.webp`}
          alt=""
          width="1792"
          height="1000"
          loading="lazy"
          decoding="async"
          draggable="false"
          className="footer-horizon-photo max-w-none"
        />
      </picture>
    </div>
  );
}
