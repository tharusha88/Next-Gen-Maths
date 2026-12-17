import React from 'react';
import { SITE_CONFIG } from '../data/teacherContent';
import './footerHorizon.css';

/**
 * The footer's background: a photo melting up into the sky of the page and
 * down into the footer's navy. Decoration only. The photo and how it is placed
 * come from SITE_CONFIG.footerPhoto; the blending is all in the CSS, so any
 * photo can take its place. Without one the footer is plain navy.
 */
export default function FooterHorizon() {
  const photo = SITE_CONFIG.footerPhoto;
  return (
    <div aria-hidden="true" className="footer-horizon">
      {photo && (
        <picture>
          {photo.small && <source media="(max-width: 767px)" srcSet={photo.small} />}
          <img
            src={photo.src}
            alt=""
            width={photo.width}
            height={photo.height}
            loading="lazy"
            decoding="async"
            draggable="false"
            className="footer-horizon-photo max-w-none"
            style={{ '--focus-x': photo.focus.x, '--focus-y': photo.focus.y }}
          />
        </picture>
      )}
    </div>
  );
}
