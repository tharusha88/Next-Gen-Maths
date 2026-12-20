import React from 'react';
import TimetableSection from '../components/TimetableSection';
import InstitutesSection from '../components/InstitutesSection';
import { BigLine, JoinButtons, Reveal } from './StoryParts';

/**
 * Chapter 6, Base camp (morning). The practical part, plain and fast: the
 * timetable by grade, the institutes with map links and the join buttons.
 * The timetable and institute cards keep their current words; only their
 * headings come from the story script.
 */
export default function ChapterBaseCamp({ t, lang, isSi, join }) {
  return (
    <section data-chapter="base-camp" aria-labelledby="base-camp-title" className="relative z-10 pb-10">
      {/* Own blue backing: the sunrise sky is still behind this text as it scrolls in */}
      <div className="story-camp-head px-5 pb-10 pt-18 sm:px-10 sm:pb-12 sm:pt-24 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl space-y-5">
            <BigLine id="base-camp-title" isSi={isSi} className="text-5xl text-white sm:text-6xl lg:text-7xl">
              {t.bigLine}
            </BigLine>
            <Reveal as="p" style={{ textWrap: 'pretty' }} className="text-lg leading-body text-sky-50 sm:text-xl">
              {t.intro}
            </Reveal>
            <Reveal delay={0.1}>
              <JoinButtons whatsapp={join.whatsapp} lms={join.lms} />
            </Reveal>
          </div>
        </div>
      </div>

      <div>
        <TimetableSection
          lang={lang}
          heading={{ eyebrow: t.chooseGrade, titlePre: t.timetableTitle[0], titleAccent: t.timetableTitle[1] }}
        />
        <InstitutesSection
          lang={lang}
          heading={{ titlePre: t.institutesTitle[0], titleAccent: t.institutesTitle[1] }}
        />
      </div>
    </section>
  );
}
