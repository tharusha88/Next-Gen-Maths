import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../../data/teacherContent';

/**
 * The page's chapters as stars joined by one line. The line is lit up to the
 * chapter being read, whose star glows. Swipes sideways on narrow phones.
 */
export default function StarTrail({ links, activeHref, label, lmsLabel, onInteract }) {
  const rowRef = useRef(null);
  const activeIndex = links.findIndex((link) => link.href === activeHref);

  // Keep the glowing star in the middle. Not scrollIntoView: that could move
  // the page as well, and would stop a smooth jump to a chapter half way.
  useEffect(() => {
    const row = rowRef.current;
    if (!row || !row.clientWidth) return;
    const item = row.querySelectorAll('[data-star]')[activeIndex];
    const left = item ? item.offsetLeft + item.offsetWidth / 2 - row.clientWidth / 2 : 0;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollTo({ left, behavior: calm ? 'auto' : 'smooth' });
  }, [activeIndex, label]);

  return (
    <nav aria-label={label} className="star-trail" onFocus={onInteract}>
      <ul ref={rowRef} className="star-trail-row no-scrollbar">
        {links.map((link, i) => (
          <li
            key={link.href}
            data-star
            className={`star-trail-item ${i <= activeIndex ? 'is-lit' : ''} ${i < activeIndex ? 'is-passed' : ''}`}
          >
            <a href={link.href} aria-current={i === activeIndex ? 'location' : undefined} onClick={onInteract}>
              {link.label}
            </a>
          </li>
        ))}
        <li className="star-trail-lms">
          <a href={SITE_CONFIG.lmsLoginUrl} target="_blank" rel="noopener noreferrer">
            {lmsLabel}
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </li>
      </ul>
    </nav>
  );
}
