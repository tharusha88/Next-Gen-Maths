import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, ChevronDown, Check } from 'lucide-react';
import { CONTENT } from '../data/teacherContent';
import SectionHeader from './SectionHeader';

const INITIAL_COUNT = 4;

export default function OfferingsSection({ lang }) {
  const t = CONTENT[lang].offerings;
  const isSi = lang === 'si';
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? t.items : t.items.slice(0, INITIAL_COUNT);
  const hasOddLast = visibleItems.length % 2 === 1;

  return (
    <section id="programs" className="relative z-10 py-6 sm:py-7 lg:py-8 px-6 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Header & Class Formats */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10 mb-6 sm:mb-8">
          <SectionHeader
            icon={Layers}
            eyebrow={t.eyebrow}
            titlePre={t.titlePre}
            titleAccent={t.titleAccent}
            subtitle={t.intro}
            isSi={isSi}
            className="mb-0 lg:max-w-xl"
          />

          {/* Informational list, deliberately not styled like buttons */}
          <div className="space-y-3 lg:max-w-sm">
            <p className="text-sm font-medium text-slate-400">{t.classTypesLabel}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {t.classTypes.map((ct, i) => (
                <li key={i} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-200">
                  <Check aria-hidden="true" className="w-4 h-4 shrink-0 text-cyan-300" />
                  <span>{ct}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* One grid for all programs: cards keep the same width when expanded */}
        <div id="programs-grid" className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <AnimatePresence initial={false}>
            {visibleItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className={`group rounded-3xl p-6 sm:p-8 glass-surface border-white/10 hover:border-cyan-400/35 transition-colors flex flex-col gap-5 ${
                  hasOddLast && idx === visibleItems.length - 1 ? 'md:col-span-2' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 font-math italic text-xl font-bold text-cyan-300 group-hover:text-white group-hover:bg-cyan-500/25 transition-colors"
                  style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.16)' }}
                >
                  {item.symbol}
                </span>

                <div className="space-y-2">
                  <h3
                    className={
                      isSi
                        ? 'font-display-si text-xl sm:text-2xl font-bold text-slate-50'
                        : 'font-display-en text-lg sm:text-xl font-bold text-slate-50'
                    }
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{ textWrap: 'pretty' }}
                    className="text-base text-slate-300/90 leading-body"
                  >
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* See More / See Less */}
        {t.items.length > INITIAL_COUNT && (
          <div className="mt-6 sm:mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              aria-controls="programs-grid"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-6 text-sm font-semibold text-cyan-200 hover:bg-cyan-400/20 hover:border-cyan-300/50 transition-colors cursor-pointer motion-safe:active:scale-[0.96]"
            >
              <span>{showAll ? t.seeLessBtn : t.seeMoreBtn}</span>
              <ChevronDown
                aria-hidden="true"
                className={`w-4 h-4 text-cyan-300 transition-transform duration-200 ${
                  showAll ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
