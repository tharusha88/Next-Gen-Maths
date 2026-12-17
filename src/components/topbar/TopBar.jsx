import React from 'react';
import { ArrowUpRight, Languages } from 'lucide-react';
import { SITE_CONFIG } from '../../data/teacherContent';
import { si } from '../../utils/astroSinhala';
import SinhalaLabel from '../SinhalaLabel';
import StarTrail from './StarTrail';
import useTopBar from './useTopBar';

/**
 * The site's top bar. No box and no menu button: the brand and both languages
 * sit straight on the sky, and the page's chapters hang beside them (below
 * them on phones and tablets) as a trail of stars that lights up as the
 * visitor climbs.
 */
export default function TopBar({ lang, links, lmsLabel, onChangeLang, onReopenGate }) {
  // Plain strings: CONTENT's Sinhala values are elements and can't go in attributes
  const isSi = lang === 'si';
  const { scrolled, tucked, activeHref, holdOpen } = useTopBar(links);

  return (
    <header className={`top-bar ${scrolled ? 'is-scrolled' : ''} ${tucked ? 'is-tucked' : ''}`}>
      <div aria-hidden="true" className="top-bar-night" />

      <div className="top-bar-row">
        <div className="top-bar-brand">
          <a
            href="#"
            className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <span aria-hidden="true" className="top-bar-mark bg-gradient-quantum font-math">
              ∑
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display-en text-[length:min(1.0625rem,4.6vw)] font-extrabold text-slate-50 sm:text-lg">
                Nextgen <span className="font-bold text-cyan-300">Maths</span>
              </span>
              <span className="block truncate text-xs text-slate-300/80">{SITE_CONFIG.teacherShortName[lang]}</span>
            </span>
          </a>
        </div>

        <StarTrail
          links={links}
          activeHref={activeHref}
          label={isSi ? 'ප්‍රධාන මෙනුව' : 'Primary'}
          lmsLabel={lmsLabel}
          onInteract={holdOpen}
        />

        <div className="top-bar-tools">
          <button
            type="button"
            onClick={onReopenGate}
            title={isSi ? 'භාෂා තේරීම විවෘත කරන්න' : 'Open language selector'}
            aria-label={isSi ? 'භාෂා තේරීම් කවුළුව විවෘත කරන්න' : 'Open language selection dialog'}
            className="top-bar-gate outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Languages aria-hidden="true" className="h-4 w-4" />
          </button>

          <div
            role="group"
            aria-label={isSi ? 'වෙබ් අඩවියේ භාෂාව තෝරන්න' : 'Select website language'}
            className="lang-pill"
            data-lang={lang}
          >
            <span aria-hidden="true" className="lang-pill-thumb bg-gradient-quantum" />
            <button
              type="button"
              lang="si"
              aria-label="සිංහල"
              aria-pressed={isSi}
              onClick={() => onChangeLang('si')}
            >
              {isSi ? si('සිං') : <SinhalaLabel />}
            </button>
            <button type="button" lang="en" aria-label="English" aria-pressed={!isSi} onClick={() => onChangeLang('en')}>
              EN
            </button>
          </div>

          <a
            href={SITE_CONFIG.lmsLoginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="top-bar-lms btn-specular bg-gradient-quantum"
          >
            {lmsLabel}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
