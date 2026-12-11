import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  GraduationCap,
  Award,
  Pause,
  Play,
} from 'lucide-react';
import { CONTENT, SITE_CONFIG } from '../data/teacherContent';

export default function HeroSection({ lang }) {
  const t = CONTENT[lang].hero;
  const isSi = lang === 'si';
  const prefersReducedMotion = useReducedMotion();

  const [hasTeacherImg, setHasTeacherImg] = useState(Boolean(SITE_CONFIG.teacherPhoto));
  const [isPaused, setIsPaused] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = null;
    let phase = 0;

    const renderFrame = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.moveTo(48, 0);
      ctx.lineTo(48, h);
      ctx.stroke();

      for (let x = 48; x < w; x += 44) {
        ctx.beginPath();
        ctx.moveTo(x, h / 2 - 3);
        ctx.lineTo(x, h / 2 + 3);
        ctx.stroke();
      }

      ctx.strokeStyle = 'rgba(37, 99, 235, 0.52)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const norm = (x - 48) / 38;
        const env = Math.exp(-Math.pow((x - w * 0.52) / (w * 0.46), 2));
        const y = h / 2 - Math.cos(norm * 1.35 - phase * 0.75) * 34 * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      let tangentX = 186;
      let tangentY = h / 2;
      for (let x = 0; x <= w; x += 2) {
        const norm = (x - 48) / 32;
        const env = Math.exp(-Math.pow((x - w * 0.5) / (w * 0.44), 2));
        const y = h / 2 - Math.sin(norm * 1.45 - phase) * 44 * env;
        if (x === tangentX) tangentY = y;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(tangentX, tangentY, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(253, 224, 71, 0.32)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(tangentX, tangentY, 6, 0, Math.PI * 2);
      ctx.stroke();

      if (!prefersReducedMotion && !isPaused) {
        phase += 0.026;
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    return () => {
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [hasTeacherImg, prefersReducedMotion, isPaused]);

  const chunkVariant = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, filter: 'blur(4px)' },
    visible: (idx) => ({
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.32,
        delay: idx * 0.1,
        ease: [0.2, 0, 0, 1],
      },
    }),
  };

  return (
    <section className="relative z-10 pt-6 pb-6 sm:pt-8 sm:pb-7 lg:pb-8 px-6 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Top-aligned grid (items-start) eliminates dead space above the Hero heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Clean Cohesive Typography + CTAs + Metrics */}
          <div className="lg:col-span-7 lg:pt-3 space-y-6">
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={chunkVariant}
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-3.5 py-1.5 text-xs font-semibold text-amber-200">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-amber-400 motion-safe:animate-pulse" />
                <span>{t.eyebrow}</span>
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={chunkVariant}
              style={{ textWrap: 'balance' }}
              className={
                isSi
                  ? 'font-display-si text-3xl sm:text-4xl xl:text-5xl font-bold leading-heading text-slate-50'
                  : 'font-display-en text-4xl sm:text-5xl font-extrabold leading-heading text-slate-50'
              }
            >
              {t.headlinePre}{' '}
              <span className="text-gradient-quantum">{t.headlineAccent}</span>{' '}
              {t.headlinePost}
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={chunkVariant}
              style={{ textWrap: 'pretty' }}
              className="text-base lg:text-lg text-slate-300/90 leading-body max-w-[54ch]"
            >
              {t.subheadline}
            </motion.p>

            {/* Focused Two-Button CTA Row */}
            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={chunkVariant}
              className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1"
            >
              <a
                href={SITE_CONFIG.lmsLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-specular bg-gradient-quantum inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 text-base font-semibold text-white"
              >
                <span>{t.primaryCta}</span>
                <ArrowUpRight aria-hidden="true" className="w-4 h-4 stroke-[2.4]" />
              </a>

              <a
                href="#timetable"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-slate-900/70 px-6 text-base font-medium text-slate-100 hover:bg-white/8 hover:border-cyan-400/35 transition-colors motion-safe:active:scale-[0.96]"
                style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)' }}
              >
                <Calendar aria-hidden="true" className="w-4 h-4 text-cyan-300" />
                <span>{t.secondaryCta}</span>
              </a>
            </motion.div>

            {/* Balanced Metrics Strip Nested Directly Inside Left Column */}
            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={chunkVariant}
              className="pt-7 mt-2 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-5"
            >
              {t.stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div
                    className={`font-tabular text-2xl font-bold tracking-tight whitespace-nowrap ${
                      idx === 0
                        ? 'text-amber-300'
                        : idx === 1
                        ? 'text-cyan-300'
                        : 'text-slate-50'
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-400 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Concentric Glass Teacher Portrait Stage */}
          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={chunkVariant}
            className="lg:col-span-5 relative w-full max-w-md mx-auto lg:max-w-none"
          >
            {/* Ambient Cyan Backglow Matching Sir's Glowing Orb */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[36px] opacity-40 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 42% 62%, rgba(34, 211, 238, 0.55), rgba(37, 99, 235, 0.2) 55%, transparent 75%)',
              }}
            />

            <div className="rounded-3xl p-2.5 glass-surface border-cyan-400/25 relative overflow-hidden">
              {hasTeacherImg ? (
                <div className="space-y-2.5">
                  <div className="relative rounded-2xl overflow-hidden bg-[#05151d] aspect-[4/4.2] outline-1 -outline-offset-1 outline-white/10">
                    <picture className="contents">
                      <source type="image/webp" srcSet={SITE_CONFIG.teacherPhoto.replace(/\.jpe?g$/i, '.webp')} />
                    <img
                      src={SITE_CONFIG.teacherPhoto}
                      alt={SITE_CONFIG.teacherFullName.en}
                      width="824"
                      height="1024"
                      {...{ fetchpriority: 'high' }}
                      decoding="async"
                      onError={() => setHasTeacherImg(false)}
                      className="w-full h-full object-cover object-top"
                    />
                    </picture>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-[to_top] from-[#070f20]/85 to-transparent"
                    />

                    {/* Floating formula chips, anchored to the photo so they never cover the caption */}
                    <div aria-hidden="true" className="animate-float-slow hidden sm:flex items-center absolute top-3 left-3 z-20 rounded-2xl glass-surface border-cyan-400/30 px-3.5 py-2">
                      <span className="font-math italic text-sm text-cyan-200">
                        x = <span className="text-slate-100">(−b ± √(b² − 4ac))</span> / 2a
                      </span>
                    </div>
                    <div aria-hidden="true" className="animate-float-delayed hidden sm:flex items-center gap-2 absolute bottom-3 right-3 z-20 rounded-2xl glass-surface-gold px-3.5 py-2 text-xs">
                      <span className="font-math italic text-sm text-amber-200 font-semibold">a² + b² = c²</span>
                      <span className="text-amber-300/80 font-tabular">· O/L</span>
                    </div>
                  </div>

                  {/* Clean Educator Caption Bar Below Portrait */}
                  <div className="rounded-2xl border border-white/8 bg-slate-950/65 px-4 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-cyan-300">
                        {t.portraitCard.role}
                      </div>
                      <div className="text-base sm:text-lg font-bold text-white leading-snug" style={{ textWrap: 'balance' }}>
                        {SITE_CONFIG.teacherFullName[lang]}
                      </div>
                      <div className="text-sm text-amber-200/90 mt-1 flex items-start gap-1.5 leading-snug">
                        <Award aria-hidden="true" className="w-4 h-4 mt-0.5 text-amber-300 shrink-0" />
                        <span>{t.portraitCard.credential}</span>
                      </div>
                    </div>

                    <span aria-hidden="true" className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 font-math italic text-base font-bold text-cyan-300">
                      ∑
                    </span>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-[#050A18] border border-white/8 p-5 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-quantum font-math italic font-bold text-white">
                        ƒ(x)
                      </span>
                      <div>
                        <div className="text-xs font-semibold text-slate-200">
                          Nextgen Wave Visualizer
                        </div>
                        <div className="font-tabular text-xs text-slate-400">
                          y = A·sin(ωx − φ)
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsPaused((p) => !p)}
                      aria-label={isPaused ? 'Play wave animation' : 'Pause wave animation'}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-slate-900/90 px-3 py-1.5 text-xs text-slate-300 hover:text-white hover:border-cyan-400/40 transition-colors cursor-pointer"
                    >
                      {isPaused ? <Play className="w-3 h-3 text-cyan-300" /> : <Pause className="w-3 h-3 text-cyan-300" />}
                      <span>{isPaused ? 'Play' : 'Pause'}</span>
                    </button>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden border border-cyan-400/15 bg-[#030712]">
                    <canvas
                      ref={canvasRef}
                      width={380}
                      height={144}
                      className="w-full h-36 block"
                    />
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block text-xs font-semibold text-cyan-300 mb-0.5">
                          {t.portraitCard.role}
                        </span>
                        <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
                          {SITE_CONFIG.teacherFullName[lang]}
                        </h2>
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                        <GraduationCap className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
