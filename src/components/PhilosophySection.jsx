import React from 'react';
import { BookOpen, Lightbulb, Quote } from 'lucide-react';
import { CONTENT, SITE_CONFIG } from '../data/teacherContent';
import ExpandableContent from './ExpandableContent';
import SectionHeader from './SectionHeader';

export default function PhilosophySection({ lang }) {
  const t = CONTENT[lang].philosophy;
  const isSi = lang === 'si';

  // Keep the initial view concise: only the first 2 short paragraphs upfront
  const previewParagraphs = t.paragraphs.slice(0, 2);
  const remainingParagraphs = t.paragraphs.slice(2);

  return (
    <section id="philosophy" className="relative z-10 py-6 sm:py-7 lg:py-8 px-6 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          icon={BookOpen}
          eyebrow={t.eyebrow}
          titlePre={t.titlePre}
          titleAccent={t.titleAccent}
          isSi={isSi}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
          {/* Opening Letter */}
          <article className="lg:col-span-7 rounded-3xl p-6 sm:p-10 glass-surface border-cyan-400/20 relative overflow-hidden">
            <span
              aria-hidden="true"
              className="font-math italic pointer-events-none select-none absolute -bottom-8 right-6 text-[8.5rem] leading-none text-cyan-400/[0.05]"
            >
              ∫
            </span>

            <p className="text-lg sm:text-xl font-bold text-amber-200 mb-5">{t.salutation}</p>

            <ExpandableContent
              moreLabel={t.expandBtn}
              lessLabel={t.collapseBtn}
              preview={
                <div className="space-y-5 text-base text-slate-300 leading-body max-w-[58ch]">
                  {previewParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      style={{ textWrap: 'pretty' }}
                      className={idx === 0 ? 'text-slate-100 font-medium text-lg' : ''}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              }
              extra={
                <div className="space-y-5 text-base text-slate-300 leading-body max-w-[58ch]">
                  {remainingParagraphs.map((para, idx) => (
                    <p key={idx} style={{ textWrap: 'pretty' }}>
                      {para}
                    </p>
                  ))}
                </div>
              }
            />

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm text-slate-400">{SITE_CONFIG.brandName}</span>
              <span className="text-base font-bold text-slate-100">
                — {SITE_CONFIG.teacherShortName[lang]}
              </span>
            </div>
          </article>

          {/* Belief Card + Thought to Remember */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div className="rounded-3xl p-6 sm:p-8 glass-surface border-white/12 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <h3
                  className={
                    isSi
                      ? 'font-display-si text-xl font-bold text-cyan-300'
                      : 'font-display-en text-lg font-bold text-cyan-300'
                  }
                >
                  {t.beliefTitle}
                </h3>
                <span aria-hidden="true" className="font-math italic text-2xl leading-none text-cyan-300/60">
                  ∴
                </span>
              </div>

              <p className="text-base font-medium text-slate-100 leading-body">{t.beliefLead}</p>

              <ol className="space-y-3">
                {t.beliefPillars.map((step, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/8 bg-slate-950/55 px-4 py-3"
                  >
                    <span
                      aria-hidden="true"
                      className="font-tabular text-xs font-bold text-cyan-300 bg-cyan-400/12 border border-cyan-400/25 rounded-lg px-2.5 py-1"
                    >
                      0{index + 1}
                    </span>
                    <span className="text-sm font-semibold text-slate-100">{step}</span>
                  </li>
                ))}
              </ol>

              {/* A takeaway, styled as a callout so it never reads as a button */}
              <p className="border-l-2 border-cyan-400/70 pl-4 text-base font-semibold leading-snug text-cyan-100">
                {t.beliefTransform}
              </p>
            </div>

            <figure className="rounded-3xl p-6 sm:p-8 glass-surface-gold space-y-4 relative overflow-hidden">
              <Quote
                aria-hidden="true"
                className="w-10 h-10 text-amber-300/20 absolute top-5 right-6"
              />
              <div className="inline-flex items-center gap-2 text-amber-300">
                <Lightbulb aria-hidden="true" className="w-4 h-4 shrink-0" />
                <h3
                  className={
                    isSi
                      ? 'font-display-si text-lg font-bold text-amber-200'
                      : 'font-display-en text-base font-bold text-amber-200'
                  }
                >
                  {t.thoughtTitle}
                </h3>
              </div>

              <blockquote
                style={{ textWrap: 'pretty' }}
                className="text-base text-slate-100 leading-body"
              >
                “{t.thoughtQuote}”
              </blockquote>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
