import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { CONTENT, INSTITUTES } from '../data/teacherContent';
import InstituteWideCard from './InstituteWideCard';
import SectionHeader from './SectionHeader';

export default function InstitutesSection({ lang, heading }) {
  // heading: optional eyebrow / title words from the story page
  const t = { ...CONTENT[lang].institutes, ...heading };
  const isSi = lang === 'si';

  return (
    <section
      id="institutes"
      className="relative z-10 py-5 sm:py-7 px-5 sm:px-10 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          icon={MapPin}
          eyebrow={t.eyebrow}
          titlePre={t.titlePre}
          titleAccent={t.titleAccent}
          subtitle={t.subtitle}
          isSi={isSi}
        />

        {/* Three centers side by side, then a wide card for one with landmarks.
            Phones: the pin stands beside the words, to keep the cards low */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-6">
          {INSTITUTES.filter((inst) => !inst.landmarks).map((inst) => (
            <div
              key={inst.id}
              className="rounded-3xl p-5 glass-surface border-white/10 hover:border-cyan-400/35 transition-colors grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 md:flex md:flex-col md:p-6"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl md:h-11 md:w-11 border border-amber-400/30 bg-amber-400/10 text-amber-300"
              >
                <MapPin className="w-5 h-5" />
              </span>

              <div className="md:mt-4">
                <div className="text-xs font-semibold text-cyan-300 mb-1">{inst.mode[lang]}</div>
                <h3 id={`inst-${inst.id}`} className="text-lg font-bold text-slate-50">
                  {inst.name[lang]}
                </h3>
                <p className="text-sm text-slate-400 mt-1">{inst.area[lang]}</p>
              </div>

              <div className="col-start-2 mt-1 -mb-2 md:mt-auto md:mb-0 md:pt-6">
                <div className="md:border-t md:border-white/10 md:pt-3">
                  <a
                    href={inst.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-describedby={`inst-${inst.id}`}
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                  >
                    <span>{t.mapBtn}</span>
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
          {INSTITUTES.filter((inst) => inst.landmarks).map((inst) => (
            <InstituteWideCard key={inst.id} inst={inst} lang={lang} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
