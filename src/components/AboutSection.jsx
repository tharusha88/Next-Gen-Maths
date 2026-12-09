import React, { useState } from 'react';
import { Award, Compass, Sparkles, CheckCircle2 } from 'lucide-react';
import { CONTENT, SITE_CONFIG } from '../data/teacherContent';
import ExpandableContent from './ExpandableContent';
import SectionHeader from './SectionHeader';
import { si } from '../utils/astroSinhala';

export default function AboutSection({ lang }) {
  const t = CONTENT[lang].about;
  const isSi = lang === 'si';
  const [hasAboutImg, setHasAboutImg] = useState(Boolean(SITE_CONFIG.teacherAboutPhoto));

  const leadParagraphs = t.paragraphs.slice(0, 2);
  const moreParagraphs = t.paragraphs.slice(2);

  return (
    <section id="about" className="relative z-10 py-6 sm:py-7 lg:py-8 px-6 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          icon={Award}
          eyebrow={t.eyebrow}
          titlePre={t.titlePre}
          titleAccent={t.titleAccent}
          isSi={isSi}
        />

        {/* Story first on phones; illustration stays in view beside it on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className={`${hasAboutImg ? 'lg:col-span-7 lg:order-2' : 'lg:col-span-12'} space-y-6 sm:space-y-8`}>
            <div className="rounded-3xl p-6 sm:p-10 glass-surface relative overflow-hidden">
              <span
                aria-hidden="true"
                className="font-math italic pointer-events-none select-none absolute top-5 right-8 text-7xl text-cyan-300/[0.06]"
              >
                π
              </span>

              <div className="flex items-start gap-2 text-sm font-semibold text-cyan-300 mb-6">
                <CheckCircle2 aria-hidden="true" className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{t.welcomeTag}</span>
              </div>

              <ExpandableContent
                moreLabel={t.seeMoreBtn}
                lessLabel={t.seeLessBtn}
                preview={
                  <div className="space-y-5 text-base text-slate-300 leading-body max-w-[60ch]">
                    {leadParagraphs.map((para, idx) => (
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
                  <div className="space-y-5 text-base text-slate-300 leading-body max-w-[60ch]">
                    {moreParagraphs.map((para, idx) => (
                      <p key={idx} style={{ textWrap: 'pretty' }}>
                        {para}
                      </p>
                    ))}
                  </div>
                }
              />
            </div>

            {/* Prestige Gold Vision Card */}
            <div className="rounded-3xl p-6 sm:p-10 glass-surface-gold space-y-4">
              <div className="flex items-center gap-2.5 text-amber-300">
                <Compass aria-hidden="true" className="w-5 h-5 shrink-0" />
                <h3
                  className={
                    isSi
                      ? 'font-display-si text-xl font-bold text-amber-200'
                      : 'font-display-en text-lg font-bold text-amber-200'
                  }
                >
                  {t.visionTitle}
                </h3>
              </div>

              <ExpandableContent
                moreLabel={isSi ? si('වැඩිදුර කියවන්න') : 'See More'}
                lessLabel={isSi ? si('කෙටියෙන් පෙන්වන්න') : 'See Less'}
                preview={
                  <p
                    style={{ textWrap: 'pretty' }}
                    className="text-base text-slate-200/95 leading-body max-w-[58ch]"
                  >
                    {t.visionParagraphs[0]}
                  </p>
                }
                extra={
                  <div className="space-y-4">
                    {t.visionParagraphs.slice(1).map((vp, i) => (
                      <p
                        key={i}
                        style={{ textWrap: 'pretty' }}
                        className="text-base text-slate-200/90 leading-body max-w-[58ch]"
                      >
                        {vp}
                      </p>
                    ))}
                    <div className="pt-3 border-t border-amber-400/20 flex items-center gap-2 text-sm font-semibold text-amber-300">
                      <Sparkles aria-hidden="true" className="w-4 h-4 shrink-0" />
                      <span>{t.visionSignoff}</span>
                    </div>
                  </div>
                }
              />
            </div>
          </div>

          {hasAboutImg && (
            <div className="lg:col-span-5 lg:order-1 lg:sticky lg:top-28 w-full max-w-md mx-auto lg:max-w-none">
              <div className="rounded-3xl p-3 glass-surface border-cyan-400/20">
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-[4/5] outline-1 -outline-offset-1 outline-white/10">
                  <picture className="contents">
                    <source type="image/webp" srcSet={SITE_CONFIG.teacherAboutPhoto.replace(/\.jpe?g$/i, '.webp')} />
                  <img
                    src={SITE_CONFIG.teacherAboutPhoto}
                    alt={`${SITE_CONFIG.teacherShortName.en} — illustrated with mathematics books and formulas`}
                    width="682"
                    height="1024"
                    loading="lazy"
                    decoding="async"
                    onError={() => setHasAboutImg(false)}
                    className="w-full h-full object-cover object-top"
                  />
                  </picture>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Credentials: one even row, pill above title so every title lines up */}
        <ul className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {t.highlights.map((item, idx) => (
            <li
              key={idx}
              className="rounded-3xl p-6 glass-surface flex flex-col items-start gap-3"
            >
              <span className="rounded-full bg-gradient-quantum px-3 py-1 font-tabular text-xs font-bold text-white shadow">
                {item.metric}
              </span>
              <h3
                className={
                  isSi
                    ? 'font-display-si text-xl font-bold text-slate-100'
                    : 'font-display-en text-lg font-bold text-slate-100'
                }
              >
                {item.title}
              </h3>
              <p className="text-sm text-slate-400 leading-body">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
