import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  BookOpen,
  FileText,
  GraduationCap,
  Languages,
  MessageCircle,
  MonitorSmartphone,
  RefreshCw,
  Users,
} from 'lucide-react';
import { FEATURED_REVIEW, SHOW_REVIEWS } from '../data/storyReviews';
import { BigLine, Reveal } from './StoryParts';

/**
 * Chapter 4, The climb (pre-dawn). Sir's three beliefs are the steps of the
 * path; the line joining them draws itself as you scroll. Sithumini's real
 * climb sits beside them, then what helps a student climb. Keeps the ids
 * "philosophy" and "programs" the nav links to.
 */
const HELP_ICONS = [GraduationCap, Languages, MonitorSmartphone, Users, RefreshCw, FileText, BookOpen, MessageCircle];

export default function ChapterClimb({ t, isSi }) {
  const stepsRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ['start 75%', 'end 55%'] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="philosophy"
      data-chapter="climb"
      aria-labelledby="climb-title"
      className="relative z-10 px-6 py-24 sm:px-10 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl space-y-6">
          <BigLine id="climb-title" isSi={isSi} className="text-5xl text-white sm:text-6xl lg:text-7xl">
            {t.bigLine}
          </BigLine>
          <Reveal as="p" style={{ textWrap: 'pretty' }} className="text-lg leading-body text-violet-100 sm:text-xl">
            {t.intro}
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          {/* The three steps, joined by a line that draws with the scroll */}
          <ol ref={stepsRef} className="relative space-y-6 pl-14 sm:pl-16">
            <span aria-hidden="true" className="absolute bottom-6 left-5 top-6 w-0.5 rounded-full bg-white/15 sm:left-6" />
            <motion.span
              aria-hidden="true"
              style={{ scaleY: lineScale }}
              className="absolute bottom-6 left-5 top-6 w-0.5 origin-top rounded-full bg-linear-to-b from-cyan-300 to-amber-300 sm:left-6"
            />
            {t.steps.map((step, i) => (
              <Reveal as="li" key={i} delay={0.05 * i} className="relative rounded-3xl glass-surface p-6">
                <span
                  aria-hidden="true"
                  className="absolute -left-14 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/60 bg-[#1b1240] font-math text-lg font-semibold italic text-amber-200 shadow-[0_0_24px_rgba(253,224,71,0.35)] sm:-left-16 sm:h-12 sm:w-12"
                >
                  {i + 1}
                </span>
                <h3 className="text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-base leading-body text-slate-300">{step.text}</p>
              </Reveal>
            ))}
          </ol>

          {SHOW_REVIEWS && (
            <Reveal as="figure" className="self-start rounded-3xl glass-surface-gold p-6 lg:sticky lg:top-28">
              <div aria-hidden="true" className="flex items-baseline gap-3 font-tabular text-amber-200">
                <span className="text-3xl font-bold text-slate-400 line-through decoration-2">{FEATURED_REVIEW.from}</span>
                <span className="text-xl">→</span>
                <span className="text-5xl font-extrabold">{FEATURED_REVIEW.to}</span>
              </div>
              <blockquote lang="en" className="mt-4 text-base leading-body text-slate-100">
                “{FEATURED_REVIEW.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-amber-200">{FEATURED_REVIEW.name}</figcaption>
            </Reveal>
          )}
        </div>

        {/* What helps you climb */}
        <div id="programs" className="mt-20">
          <Reveal as="h3" className="text-2xl font-bold text-white sm:text-3xl">
            {t.helpTitle}
          </Reveal>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.helpItems.map((item, i) => {
              const Icon = HELP_ICONS[i] || BookOpen;
              return (
                <Reveal
                  as="li"
                  key={i}
                  delay={0.04 * i}
                  className="flex min-h-16 items-center gap-3 rounded-2xl glass-surface px-4 py-3 text-sm font-semibold leading-body text-slate-100"
                >
                  <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-cyan-300" />
                  <span>{item}</span>
                </Reveal>
              );
            })}
          </ul>

          <Reveal
            as="p"
            className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-300/30 bg-emerald-400/10 p-5 text-base leading-body text-emerald-50"
          >
            <MessageCircle aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-emerald-300" />
            <span>{t.whatsappWords}</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
