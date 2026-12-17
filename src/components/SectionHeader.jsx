import React from 'react';

/**
 * Shared section header: eyebrow chip, H2 on the single heading scale
 * (24 → 30 → 36px; Sinhala gets Astro 11 at +8%, and 30px on phones, where its
 * thin strokes are hard to read any smaller), optional intro paragraph.
 */
export default function SectionHeader({
  icon: Icon,
  eyebrow,
  titlePre,
  titleAccent,
  subtitle,
  isSi,
  className = 'mb-6 sm:mb-8',
}) {
  return (
    <div className={`max-w-2xl space-y-4 ${className}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-200">
        {Icon && <Icon aria-hidden="true" className="w-3.5 h-3.5 text-cyan-300" />}
        <span>{eyebrow}</span>
      </span>

      <h2
        style={{ textWrap: 'balance' }}
        className={`${
          isSi ? 'font-display-si' : 'font-display-en'
        } ${isSi ? 'text-3xl' : 'text-2xl'} sm:text-3xl lg:text-4xl font-bold leading-heading text-slate-50`}
      >
        {titlePre} <span className="text-gradient-quantum">{titleAccent}</span>
      </h2>

      {subtitle && (
        <p style={{ textWrap: 'pretty' }} className="text-base text-slate-300/90 leading-body">
          {subtitle}
        </p>
      )}
    </div>
  );
}
