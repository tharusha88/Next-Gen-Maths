import React from 'react';
import { Quote } from 'lucide-react';
import { REVIEWS } from '../data/storyReviews';
import { Reveal } from './StoryParts';

/**
 * "In their own words": five written reviews from students and parents, in
 * English on both language versions. Shown only when SHOW_REVIEWS allows.
 * On phones they are one row to swipe through (.swipe-row in mobile.css), not
 * three screens of scrolling; the next card peeks in to show there is more.
 */
export default function ReviewWall({ title }) {
  return (
    <div>
      <Reveal as="h3" className="story-card-dawn inline-block rounded-full px-5 py-2 text-2xl font-bold text-[#2a1606] sm:text-3xl">
        {title}
      </Reveal>
      <ul className="swipe-row mt-5 gap-4 sm:mt-6 sm:columns-2 lg:columns-3">
        {REVIEWS.map((review, i) => (
          <Reveal as="li" key={review.id} delay={0.05 * i} className="break-inside-avoid sm:mb-4">
            <figure className="story-card-dawn flex h-full flex-col rounded-3xl p-5 sm:block sm:h-auto sm:p-6">
              <Quote aria-hidden="true" className="h-6 w-6 text-amber-600" />
              <blockquote lang="en" className="mt-3 text-base leading-body text-[#2a1606]">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-auto pt-4 text-sm font-semibold text-[#7c4a14]">{review.name}</figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
