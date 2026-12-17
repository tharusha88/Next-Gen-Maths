import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, MessageCircle, ExternalLink } from 'lucide-react';
import { CONTENT, SITE_CONFIG, TIMETABLE_ITEMS } from '../data/teacherContent';
import SectionHeader from './SectionHeader';

export default function TimetableSection({ lang, heading }) {
  // heading: optional eyebrow / title words from the story page
  const t = { ...CONTENT[lang].timetable, ...heading };
  const isSi = lang === 'si';
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filteredClasses =
    selectedFilter === 'all'
      ? TIMETABLE_ITEMS
      : TIMETABLE_ITEMS.filter((item) => item.gradeKey === selectedFilter);

  const handleFilterSelect = (key, e) => {
    setSelectedFilter(key);
    e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  return (
    <section id="timetable" className="relative z-10 py-6 sm:py-7 lg:py-8 px-5 sm:px-10 lg:px-12">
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
          className="-mx-5 mb-3 flex items-center gap-2 overflow-x-auto overscroll-x-contain no-scrollbar scroll-px-5 px-5 pt-1 pb-3 sm:-mx-1 sm:mb-8 sm:gap-2.5 sm:scroll-px-1 sm:px-1"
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
            ? `පන්ති ${filteredClasses.length}ක් පෙන්වයි`
            : `${filteredClasses.length} ${filteredClasses.length === 1 ? 'class' : 'classes'} shown`}
        </p>

        <div id="timetable-results" className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {filteredClasses.map((cls) => (
            <div
              key={cls.id}
              className={`rounded-3xl p-4 sm:p-6 flex flex-col transition-colors ${
                cls.featured
                  ? 'glass-surface-gold'
                  : 'glass-surface border-white/10 hover:border-cyan-400/35'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  id={`${cls.id}-grade`}
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                    cls.featured
                      ? 'bg-amber-400/20 text-amber-200 border border-amber-400/35'
                      : 'bg-cyan-400/12 text-cyan-200 border border-cyan-400/25'
                  }`}
                >
                  {cls.gradeLabel[lang]}
                </span>
                <span className="rounded-full bg-white/6 border border-white/10 px-3 py-1 text-xs font-medium text-slate-300">
                  {cls.mediumLabel[lang]}
                </span>
              </div>

              {/* Phones: day and time share a line */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 sm:mt-5 sm:block sm:space-y-1">
                <h3 id={`${cls.id}-day`} className="text-xl font-bold text-white">
                  {cls.day[lang]}
                </h3>
                <div className="flex items-center gap-2 font-tabular text-sm font-semibold text-cyan-300">
                  <Clock aria-hidden="true" className="w-4 h-4 shrink-0" />
                  <span>{cls.time}</span>
                </div>
              </div>

              <div className="mt-2 text-sm sm:mt-4 sm:space-y-1">
                <div className="flex items-start gap-2 text-slate-200 font-medium">
                  <MapPin aria-hidden="true" className="w-4 h-4 mt-0.5 text-amber-300 shrink-0" />
                  <span>{cls.location[lang]}</span>
                </div>
                <div className="pl-6 text-slate-400">{cls.type[lang]}</div>
              </div>

              <div className="mt-auto pt-4 sm:pt-6">
                <div className="flex items-center justify-between gap-x-2 max-[349px]:flex-wrap sm:flex-wrap sm:gap-x-3 sm:gap-y-1 sm:border-t sm:border-white/10 sm:pt-4">
                  <a
                    href={SITE_CONFIG.contacts.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-describedby={`${cls.id}-grade ${cls.id}-day`}
                    className="inline-flex min-h-11 min-w-0 items-center gap-1.5 rounded-xl py-1.5 text-left leading-snug bg-white/8 hover:bg-white/15 border border-white/12 px-2.5 sm:gap-2 sm:px-3.5 text-sm font-semibold text-slate-100 transition-colors motion-safe:active:scale-[0.96]"
                  >
                    <MessageCircle aria-hidden="true" className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{t.enrollBtn}</span>
                  </a>

                  <a
                    href={cls.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-describedby={`${cls.id}-grade ${cls.id}-day`}
                    className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
                  >
                    <span>{t.directionsBtn}</span>
                    <ExternalLink aria-hidden="true" className="w-3.5 h-3.5 max-sm:hidden" />
                  </a>
                </div>
              </div>
            </div>
          ))}

          {/* Grades 6–7, Sinhala medium & individual classes are arranged on request */}
          {selectedFilter === 'all' && t.customCard && (
            <div className="rounded-3xl p-4 sm:p-6 flex flex-col border border-dashed border-cyan-400/30 bg-cyan-400/[0.04]">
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
      </div>
    </section>
  );
}
