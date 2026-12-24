import React from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, MonitorPlay } from 'lucide-react';
import { SITE_CONFIG } from '../data/teacherContent';

/** One class: day and time on the first line, place and map link on the second. */
function ClassRow({ cls, lang, gradeId, mapLabel, showMedium }) {
  const dayId = `${cls.id}-day`;
  const PlaceIcon = cls.online ? MonitorPlay : MapPin;

  return (
    <li className="border-t border-white/10 py-2 sm:py-3">
      <div className="flex flex-wrap items-center justify-between gap-x-3">
        <h4 id={dayId} className="text-base font-bold text-white sm:text-lg lg:max-xl:text-base">
          {cls.day[lang]}
        </h4>
        {cls.time && (
          <div className="flex items-center gap-1.5 font-tabular text-sm font-semibold text-cyan-300">
            <Clock aria-hidden="true" className="h-4 w-4 shrink-0 lg:max-xl:hidden" />
            <span>{cls.time}</span>
          </div>
        )}
      </div>

      <div className="mt-0.5 flex items-start justify-between gap-3 text-sm sm:mt-1">
        <div className="flex min-w-0 items-start gap-2">
          <PlaceIcon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <div className="min-w-0">
            <div className="font-medium text-slate-200">{cls.location[lang]}</div>
            {cls.landmark && (
              <div style={{ textWrap: 'pretty' }} className="text-xs leading-snug text-slate-400 sm:leading-relaxed">
                {cls.landmark[lang]}
              </div>
            )}
            {showMedium && <div className="text-slate-400">{cls.mediumLabel[lang]}</div>}
          </div>
        </div>

        {/* 44 px to tap; the margins keep the row as low as its text */}
        {cls.mapUrl && (
          <a
            href={cls.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby={`${gradeId} ${dayId}`}
            className="-my-3 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-end gap-1.5 font-medium text-cyan-300 transition-colors hover:text-cyan-200"
          >
            <span>{mapLabel}</span>
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </li>
  );
}

/**
 * One grade with all its classes, so the grade, medium and WhatsApp button are
 * said once. `wide` is for a grade picked in the filter: it has the row to
 * itself and its classes stand side by side.
 */
export default function TimetableGradeCard({ classes, lang, t, wide = false, className = '' }) {
  const [first] = classes;
  const gradeId = `${first.gradeKey}-title`;
  const oneMedium = classes.every((cls) => cls.mediumKey === first.mediumKey);

  return (
    <div
      className={`flex flex-col rounded-3xl p-4 transition-colors sm:p-6 ${
        first.featured ? 'glass-surface-gold' : 'glass-surface border-white/10 hover:border-cyan-400/35'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3
          id={gradeId}
          className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-bold ${
            first.featured
              ? 'border-amber-400/35 bg-amber-400/20 text-amber-200'
              : 'border-cyan-400/25 bg-cyan-400/12 text-cyan-200'
          }`}
        >
          {first.gradeLabel[lang]}
        </h3>
        {oneMedium && (
          <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-medium text-slate-300">
            {first.mediumLabel[lang]}
          </span>
        )}
      </div>
      <p className="mt-2 mb-2 text-sm text-slate-400 sm:mt-2.5 sm:mb-3">{first.type[lang]}</p>

      <ul className={wide ? 'grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3' : ''}>
        {classes.map((cls) => (
          <ClassRow
            key={cls.id}
            cls={cls}
            lang={lang}
            gradeId={gradeId}
            mapLabel={t.mapShort}
            showMedium={!oneMedium}
          />
        ))}
      </ul>

      <div className="mt-auto border-t border-white/10 pt-3 sm:pt-4">
        <a
          href={SITE_CONFIG.contacts.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-describedby={gradeId}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/12 bg-white/8 px-3.5 py-1.5 text-left text-sm leading-snug font-semibold text-slate-100 transition-colors hover:bg-white/15 motion-safe:active:scale-[0.96]"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{t.enrollBtn}</span>
        </a>
      </div>
    </div>
  );
}
