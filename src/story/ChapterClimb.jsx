import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ClipboardList,
  FileText,
  GraduationCap,
  Languages,
  MessageCircle,
  MonitorSmartphone,
  ScrollText,
  Users,
} from 'lucide-react';
import { FEATURED_REVIEW, SHOW_REVIEWS } from '../data/storyReviews';
import { SITE_CONFIG } from '../data/teacherContent';
import { si } from '../utils/astroSinhala';
import { BigLine, Reveal } from './StoryParts';
import SirLetterDialog from './SirLetterDialog';

/**
 * Chapter 4, The climb (pre-dawn). Sir's three beliefs are the steps of the
 * path; the line joining them draws itself as you scroll. Sir's complete
 * letter to parents & students opens in a native top-layer glass modal so
 * the mountain climb stays uncluttered. Keeps the ids "philosophy" and
 * "programs" the nav links to.
 */
const HELP_ICONS = [
  GraduationCap,
  Languages,
  Users,
  MonitorSmartphone,
  FileText,
  ClipboardList,
  BookOpen,
];

export default function ChapterClimb({ t, isSi }) {
  const lang = isSi ? 'si' : 'en';
  const [letterOpen, setLetterOpen] = useState(false);
  const stepsRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ['start 75%', 'end 55%'] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="philosophy"
      data-chapter="climb"
      aria-labelledby="climb-title"
      className="relative z-10 px-5 py-(--chapter-pad) sm:px-10 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl space-y-5">
          <BigLine id="climb-title" isSi={isSi} className="text-5xl text-white sm:text-6xl lg:text-7xl">
            {t.bigLine}
          </BigLine>
          <Reveal as="p" style={{ textWrap: 'pretty' }} className="text-lg leading-body text-violet-100 sm:text-xl">
            {t.intro}
          </Reveal>

          {/* Compact trigger pill for Sir's full personal letter */}
          <Reveal delay={0.08}>
            <button
              type="button"
              onClick={() => setLetterOpen(true)}
              className="group inline-flex min-h-11 items-center gap-x-3 rounded-2xl border border-amber-300/35 bg-amber-400/10 px-4 py-2.5 text-left text-sm font-semibold text-amber-100 md:backdrop-blur-md transition-colors hover:border-amber-300/65 hover:bg-amber-400/18 focus-visible:ring-2 focus-visible:ring-amber-300 outline-none cursor-pointer"
            >
              <ScrollText aria-hidden="true" className="h-4 w-4 shrink-0 text-amber-300" />
              {/* The words wrap beside the icon, never under it */}
              <span className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="text-amber-200/95">{t.letter.triggerGreeting}</span>
                <span aria-hidden="true" className="hidden sm:inline text-amber-300/45">·</span>
                <span className="inline-flex items-center gap-1 text-white underline decoration-amber-300/60 underline-offset-4 group-hover:decoration-amber-200">
                  <span>{t.letter.triggerCta}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-amber-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </span>
            </button>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          {/* The three steps, joined by a line that draws with the scroll */}
          <ol ref={stepsRef} className="relative space-y-4 pl-12 sm:space-y-5 sm:pl-16">
            <span aria-hidden="true" className="absolute bottom-6 left-[1.1875rem] top-6 w-0.5 rounded-full bg-white/15 sm:left-6" />
            <motion.span
              aria-hidden="true"
              style={{ scaleY: reduceMotion ? 1 : lineScale }}
              className="absolute bottom-6 left-[1.1875rem] top-6 w-0.5 origin-top rounded-full bg-linear-to-b from-cyan-300 to-amber-300 sm:left-6"
            />
            {t.steps.map((step, i) => (
              <Reveal as="li" key={i} delay={0.05 * i} className="relative rounded-3xl glass-surface p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className="absolute -left-12 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/60 bg-[#1b1240] font-math text-lg font-semibold italic text-amber-200 shadow-[0_0_24px_rgba(253,224,71,0.35)] sm:-left-16 sm:top-6 sm:h-12 sm:w-12"
                >
                  {i + 1}
                </span>
                <h3 className="text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-base leading-body text-slate-300">{step.text}</p>
              </Reveal>
            ))}
          </ol>

          {SHOW_REVIEWS && (
            <Reveal as="figure" className="self-start rounded-3xl glass-surface-gold p-5 sm:p-6 lg:sticky lg:top-28">
              <div aria-hidden="true" className="flex items-baseline gap-3 font-tabular text-amber-200">
                <span className="text-3xl font-bold text-slate-400 line-through decoration-2">{FEATURED_REVIEW.from}</span>
                <span className="text-xl">→</span>
                <span className="text-5xl font-extrabold">{FEATURED_REVIEW.to}</span>
              </div>
              <blockquote lang={lang} className={`mt-4 text-base leading-body text-slate-100 ${isSi ? 'font-display-si' : ''}`}>
                “{si(FEATURED_REVIEW.quote[lang])}”
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-amber-200">{si(FEATURED_REVIEW.name[lang])}</figcaption>
            </Reveal>
          )}
        </div>

        {/* What helps you climb (Learning Opportunities & Student Support) */}
        <div id="programs" className="mt-(--block-gap)">
          <div className="max-w-3xl space-y-2.5">
            <Reveal as="h3" className="text-2xl font-bold text-white sm:text-3xl">
              {t.helpTitle}
            </Reveal>
            <Reveal as="p" delay={0.05} style={{ textWrap: 'pretty' }} className="text-base leading-body text-slate-300">
              {t.helpIntro}
            </Reveal>
          </div>

          <ul className="mt-6 grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.helpItems.map((item, i) => {
              const Icon = HELP_ICONS[i] || BookOpen;
              const isLast = i === t.helpItems.length - 1;
              return (
                <Reveal
                  as="li"
                  key={i}
                  delay={0.04 * i}
                  className={isLast ? 'sm:col-span-2 lg:col-span-2' : ''}
                >
                  <details className="story-disclosure group rounded-2xl glass-surface transition-colors hover:border-cyan-300/30 open:border-cyan-300/40">
                    <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-semibold leading-body text-slate-100 outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                      <span className="flex items-center gap-3">
                        <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-cyan-300" />
                        <span>{item.title}</span>
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-cyan-300"
                      />
                    </summary>
                    <p
                      style={{ textWrap: 'pretty' }}
                      className="border-t border-white/8 px-4 pb-3.5 pt-2.5 text-base leading-body text-slate-300 sm:text-sm"
                    >
                      {item.desc}
                    </p>
                  </details>
                </Reveal>
              );
            })}
          </ul>

          {/* Continuous WhatsApp Support — compact by default, expands for full message */}
          <Reveal className="mt-6">
            <details className="story-disclosure group rounded-2xl border border-emerald-400/35 bg-slate-950/85 text-emerald-50 md:bg-slate-950/75 md:backdrop-blur-md transition-colors hover:border-emerald-300/50 open:border-emerald-300/55">
              <summary className="flex cursor-pointer items-start gap-3 rounded-2xl p-5 text-base leading-body outline-none focus-visible:ring-2 focus-visible:ring-emerald-300">
                <MessageCircle aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-emerald-300" />
                <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <strong className="font-bold text-emerald-200">{t.whatsappSupport.title}:</strong>
                  <span>
                    {t.whatsappSupport.lead} {t.whatsappSupport.closing}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/35 bg-emerald-400/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-200">
                    <span>{t.whatsappSupport.moreLabel}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-200 group-open:rotate-180"
                    />
                  </span>
                </span>
              </summary>

              <div className="space-y-3 border-t border-emerald-300/20 px-5 pb-5 pt-3.5 text-base leading-body text-emerald-50/90 sm:pl-13">
                {t.whatsappSupport.paragraphs.map((para, idx) => (
                  <p key={idx} style={{ textWrap: 'pretty' }}>
                    {para}
                  </p>
                ))}
                <div className="pt-1">
                  <a
                    href={SITE_CONFIG.contacts.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-emerald-200 underline decoration-emerald-300/60 underline-offset-4 hover:text-white"
                  >
                    <span>{t.whatsappSupport.ctaLabel}</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </details>
          </Reveal>
        </div>
      </div>

      <SirLetterDialog
        isOpen={letterOpen}
        onClose={() => setLetterOpen(false)}
        letter={t.letter}
        isSi={isSi}
      />
    </section>
  );
}
