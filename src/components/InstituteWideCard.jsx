import React from 'react';
import { BookOpen, Bus, ExternalLink, MapPin } from 'lucide-react';

const LANDMARK_ICONS = {
  bus: Bus,
  books: BookOpen,
};

/**
 * An institute with landmarks: a card as wide as the three above it. Its three
 * parts (name, landmarks, map link) stand on the same columns as those cards.
 * Phones: one under the other, beside the pin, like the other cards.
 */
export default function InstituteWideCard({ inst, lang, t }) {
  return (
    <div className="glass-surface rounded-3xl border-white/10 p-5 transition-colors hover:border-cyan-400/35 md:col-span-3 md:grid md:grid-cols-3 md:items-center md:gap-6 md:px-0 md:py-6">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 md:px-6 md:max-lg:block lg:gap-x-4">
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-amber-300 md:h-11 md:w-11"
        >
          <MapPin className="h-5 w-5" />
        </span>
        <div className="md:max-lg:mt-4">
          <div className="mb-1 text-xs font-semibold text-cyan-300">{inst.mode[lang]}</div>
          <h3 id={`inst-${inst.id}`} className="text-lg font-bold text-slate-50">
            {inst.name[lang]}
          </h3>
          <p className="mt-1 text-sm text-slate-400">{inst.area[lang]}</p>
        </div>
      </div>

      {/* Phones: 13 = the pin and its gap, so the text keeps one left edge */}
      <div className="mt-3 pl-13 md:mt-0 md:flex md:flex-col md:justify-center md:self-stretch md:border-l md:border-white/10 md:px-6">
        <div className="text-xs font-semibold text-cyan-300">{t.landmarksLabel}</div>
        <ul className="mt-2 space-y-2">
          {inst.landmarks.map(({ key, label }) => {
            const Icon = LANDMARK_ICONS[key];
            return (
              <li key={key} className="flex items-start gap-2 text-sm font-medium text-slate-200">
                <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>{label[lang]}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-1 -mb-2 pl-13 md:my-0 md:flex md:items-center md:self-stretch md:border-l md:border-white/10 md:px-6">
        <a
          href={inst.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-describedby={`inst-${inst.id}`}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
        >
          <span>{t.mapBtn}</span>
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4" />
        </a>
      </div>
    </div>
  );
}
