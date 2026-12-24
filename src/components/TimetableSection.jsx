import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MessageCircle } from 'lucide-react';
import { CONTENT, SITE_CONFIG, TIMETABLE_ITEMS } from '../data/teacherContent';
import SectionHeader from './SectionHeader';
import TimetableGradeCard from './TimetableGradeCard';
import TimetableNotice from './TimetableNotice';

// One card per grade, the O/L batch first. Each keeps its classes in the order
// of TIMETABLE_ITEMS, Monday to Sunday.
const GRADES = [...new Set(TIMETABLE_ITEMS.map((item) => item.gradeKey))]
  .reverse()
  .map((gradeKey) => ({ gradeKey, classes: TIMETABLE_ITEMS.filter((item) => item.gradeKey === gradeKey) }));

export default function TimetableSection({ lang, heading }) {
  // heading: optional eyebrow / title words from the story page
  const t = { ...CONTENT[lang].timetable, ...heading };
  const isSi = lang === 'si';
  const [selectedFilter, setSelectedFilter] = useState('all');

  const showAll = selectedFilter === 'all';
  const shownGrades = showAll ? GRADES : GRADES.filter((grade) => grade.gradeKey === selectedFilter);
  const classCount = shownGrades.reduce((sum, grade) => sum + grade.classes.length, 0);

  const handleFilterSelect = (key, e) => {
    setSelectedFilter(key);
    e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  return (
    <section id="timetable" className="relative z-10 py-5 sm:py-7 px-5 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          icon={Calendar}
          eyebrow={t.eyebrow}
          titlePre={t.titlePre}
          titleAccent={t.titleAccent}
          subtitle={t.subtitle}
          isSi={isSi}
        />

        {/* Grade filter: toggle buttons. Padding keeps focus rings clear of the
            scroll clip. On phones the row runs to both edges of the screen, so a
            cut-off chip reads as "there is more". */}
        <div
          role="group"
          aria-label={isSi ? 'ශ්‍රේණිය අනුව පන්ති පෙරන්න' : 'Filter classes by grade'}
          className="-mx-5 mb-3 flex items-center gap-2 overflow-x-auto overscroll-x-contain no-scrollbar scroll-px-5 px-5 pt-1 pb-3 sm:-mx-1 sm:mb-4 sm:gap-2.5 sm:scroll-px-1 sm:px-1"
        >
          {t.filters.map((tab) => {
            const active = selectedFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={active}
                aria-controls="timetable-results"
                onClick={(e) => handleFilterSelect(tab.key, e)}
                className={`filter-chip relative flex-none inline-flex min-h-11 items-center rounded-xl border px-4 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  active
                    ? 'border-transparent text-white'
                    : 'border-white/10 bg-slate-900/70 text-slate-300 hover:text-white hover:border-white/20'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="timetable-active-filter"
                    transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
                    className="absolute -inset-px rounded-xl bg-gradient-quantum -z-10"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          {isSi
            ? `පන්ති ${classCount}ක් පෙන්වයි`
            : `${classCount} ${classCount === 1 ? 'class' : 'classes'} shown`}
        </p>

        <div id="timetable-results" className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {shownGrades.map(({ gradeKey, classes }, idx) => (
            <TimetableGradeCard
              key={gradeKey}
              classes={classes}
              lang={lang}
              t={t}
              wide={!showAll}
              // Two columns: Grade 8 is short, so the card below stands under it
              // and Grade 9 runs beside both
              className={showAll ? (idx === GRADES.length - 2 ? 'sm:max-lg:row-span-2' : '') : 'col-span-full'}
            />
          ))}

          {/* Grades 6–7, Sinhala medium & individual classes are arranged on request.
              Three columns: it closes the last row beside Grade 8 */}
          {showAll && t.customCard && (
            <div className="lg:col-span-2 rounded-3xl p-4 sm:p-6 flex flex-col border border-dashed border-cyan-400/30 bg-cyan-400/[0.04]">
              {/* Compact on purpose: no badge (it repeated the title) and one action,
                  so this card is no taller than the class cards beside it */}
              <h3 className="text-xl font-bold text-white">{t.customCard.title}</h3>
              <p style={{ textWrap: 'pretty' }} className="mt-2 text-sm text-slate-300 leading-body">
                {t.customCard.desc}
              </p>
              <div className="mt-auto pt-5">
                <a
                  href={SITE_CONFIG.contacts.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-specular bg-gradient-whatsapp flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 sm:inline-flex text-sm font-semibold text-white"
                >
                  <MessageCircle aria-hidden="true" className="w-4 h-4 shrink-0" />
                  <span>{t.customCard.ctaPrimary}</span>
                </a>
              </div>
            </div>
          )}
        </div>

        <TimetableNotice notice={t.notice} lang={lang} />
      </div>
    </section>
  );
}
