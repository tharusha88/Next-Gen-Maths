import React, { useSyncExternalStore } from 'react';

/**
 * Astro 11 (headings) and Sara Pramesha (all other text) are legacy FM /
 * Wijesekara fonts: their glyphs sit on ASCII code points and both use the same
 * key layout, so one converted ASCII run serves either font. The real Unicode
 * text is kept beside it (visually hidden) for screen readers, copy-paste and
 * search. Until the fonts load, Unicode Noto Sans Sinhala is shown instead.
 *
 * Both fonts and the 35 KB glyph map load only when Sinhala is shown.
 */

// A run is a Sinhala word plus any Sinhala words that follow it after spaces,
// and the space just before it (after "." or an English word), so every gap
// before a Sinhala word renders in the Sinhala font at a consistent width.
const SINHALA_RUN_SPLIT = /([ \u00A0]*[\u0D80-\u0DFF\u200D]+(?:[ \u00A0]+[\u0D80-\u0DFF\u200D]+)*)/g;
const HAS_SINHALA = /[\u0D80-\u0DFF]/;

let astroMap = null;
let astroPattern = null;
let isAstroFontLoaded = false;
let loadPromise = null;
const listeners = new Set();

function escapeRegex(s) {
  return s.replace(/[-/\^$*+?.()|[\]{}]/g, '\$&');
}

export function convertSinhalaRunToAstro(run) {
  if (!astroMap) return run;
  return run
    .replace(astroPattern, (match) => astroMap[match] ?? match)
    .replace(/\u200D/g, '');
}

/** Loads Astro 11, Sara Pramesha and the glyph map once. Safe to call repeatedly. */
export function ensureAstroFont() {
  if (loadPromise) return loadPromise;
  if (typeof window === 'undefined' || typeof FontFace === 'undefined') return null;

  // BASE_URL so the fonts are found when the site is served from a sub-folder
  const fontDir = `${import.meta.env.BASE_URL}fonts/`;
  const faceOptions = { weight: '400', style: 'normal', display: 'block' };
  const headingFace = new FontFace('Astro11', `url(${fontDir}Astro11.ttf)`, faceOptions);
  const bodyFace = new FontFace('SaraPramesha', `url(${fontDir}sara-pramesha.woff)`, faceOptions);

  loadPromise = Promise.all([headingFace.load(), bodyFace.load(), import('./astroMap.js')])
    .then(([loadedHeading, loadedBody, mod]) => {
      document.fonts.add(loadedHeading);
      document.fonts.add(loadedBody);
      astroMap = Object.fromEntries(mod.ASTRO_PAIRS);
      astroPattern = new RegExp(mod.ASTRO_PAIRS.map(([k]) => escapeRegex(k)).join('|'), 'g');
      isAstroFontLoaded = true;
      document.documentElement.classList.add('astro-ready');
      listeners.forEach((fn) => fn());
    })
    .catch((err) => {
      console.error('Failed to load the Sinhala fonts:', err);
    });

  return loadPromise;
}

function subscribeFont(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getFontSnapshot() {
  return isAstroFontLoaded;
}

export function AstroText({ text }) {
  const ready = useSyncExternalStore(subscribeFont, getFontSnapshot, () => false);

  if (typeof text !== 'string' || !HAS_SINHALA.test(text) || !ready) {
    return text;
  }

  const parts = text.split(SINHALA_RUN_SPLIT);
  // One wrapper, so inside a flex button or chip the whole string is a single
  // flex item and the spaces between "8" and "ශ්‍රේණිය" are not stripped
  return (
    <span className="si-text">
      {parts.map((part, idx) => {
        if (!part) return null;
        if (HAS_SINHALA.test(part)) {
          return (
            <React.Fragment key={idx}>
              <span className="si-astro" aria-hidden="true">
                {convertSinhalaRunToAstro(part)}
              </span>
              <span className="si-clean">{part}</span>
            </React.Fragment>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
}

export function si(text) {
  if (typeof text !== 'string' || !HAS_SINHALA.test(text)) {
    return text;
  }
  return <AstroText text={text} />;
}

/**
 * Recursively wraps any Sinhala-containing string leaf in a data object/array
 * with <AstroText />, leaving pure English/URL/ID strings untouched as plain strings.
 */
export function astroizeTree(node) {
  if (typeof node === 'string') {
    return HAS_SINHALA.test(node) ? <AstroText text={node} /> : node;
  }
  if (Array.isArray(node)) {
    return node.map((item) => astroizeTree(item));
  }
  if (node && typeof node === 'object' && !React.isValidElement(node)) {
    const out = {};
    for (const [k, v] of Object.entries(node)) {
      out[k] = astroizeTree(v);
    }
    return out;
  }
  return node;
}
