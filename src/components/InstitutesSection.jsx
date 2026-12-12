import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { CONTENT, INSTITUTES } from '../data/teacherContent';
import SectionHeader from './SectionHeader';

export default function InstitutesSection({ lang, heading }) {
  // heading: optional eyebrow / title words from the story page
  const t = { ...CONTENT[lang].institutes, ...heading };
  const isSi = lang === 'si';

  return (
    <section
      id="institutes"
      className="relative z-10 py-6 sm:py-7 lg:py-8 px-6 sm:px-10 lg:px-12"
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

        {/* 3 Physical Centers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {INSTITUTES.map((inst) => (
            <div
              key={inst.id}
              className="rounded-3xl p-6 glass-surface border-white/10 hover:border-cyan-400/35 transition-colors flex flex-col"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-amber-300"
              >
                <MapPin className="w-5 h-5" />
              </span>

              <div className="mt-4">
                <div className="text-xs font-semibold text-cyan-300 mb-1">{inst.mode[lang]}</div>
                <h3 id={`inst-${inst.id}`} className="text-lg font-bold text-slate-50">
                  {inst.name[lang]}
                </h3>
                <p className="text-sm text-slate-400 mt-1">{inst.area[lang]}</p>
              </div>

              <div className="mt-auto pt-6">
                <div className="pt-3 border-t border-white/10">
                  <a
                    href={inst.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-describedby={`inst-${inst.id}`}
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                  >
                    <span>{t.mapBtn}</span>
                    <ExternalLink aria-hidden="true" className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
