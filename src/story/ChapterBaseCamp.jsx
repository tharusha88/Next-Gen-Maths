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
    <section data-chapter="base-camp" aria-labelledby="base-camp-title" className="relative z-10 pb-16">
      {/* Own blue backing: the sunrise sky is still behind this text as it scrolls in */}
      <div className="story-camp-head pb-12 pt-24 sm:pb-16 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-10 lg:px-12">
          <div className="max-w-3xl space-y-6">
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

      <div className="space-y-10">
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
