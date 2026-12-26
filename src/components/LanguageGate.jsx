import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronsDown } from 'lucide-react';
import { CONTENT } from '../data/teacherContent';
import { si, ensureAstroFont } from '../utils/astroSinhala';
import MathCheck from './MathCheck';

/**
 * Native top-layer <dialog> language selector.
 * Every pick (new visit or reopened from the nav) asks a short sum; the
 * answer calls onComplete, which switches language and plays the maths loader.
 * Skipping the sum calls onSelectLanguage, which goes straight in.
 * A returning visitor (knownLang) starts at the sum, in their language.
 * Esc never traps anyone: at that opening sum it skips, on the cards of a new
 * visit (isWelcome) it means English (or knownLang), and when reopened from
 * the nav it closes and keeps the current language.
 */
/** Glow outline, sweeping sheen and (once tapped) the check badge of a card. */
function CardEffects({ isPicked }) {
  return (
    <>
      <span aria-hidden="true" className="lang-cue pointer-events-none absolute -inset-px rounded-2xl border" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
        <span className="lang-sheen absolute inset-y-0 left-0 w-2/5" />
      </span>
      {isPicked && (
        <span
          aria-hidden="true"
          className="lang-picked-badge absolute -right-2 -top-2 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg"
        >
          <Check className="h-4 w-4 stroke-[3]" />
        </span>
      )}
    </>
  );
}

export default function LanguageGate({ isOpen, isWelcome, knownLang, onSelectLanguage, onComplete, onDismiss }) {
  const dialogRef = useRef(null);
  const firstStep = knownLang ? 'check' : 'lang';
  const [step, setStep] = useState(firstStep); // lang | check
  const [pendingLang, setPendingLang] = useState(knownLang ?? 'en');
  const [picked, setPicked] = useState(null); // card just tapped, before the question opens
  const pickTimer = useRef(null);
  const [keyboardUsed, setKeyboardUsed] = useState(false); // stops the looping cues
  const reduceMotion = useReducedMotion();

  useEffect(() => () => clearTimeout(pickTimer.current), []);

  // The cards have Sinhala headings, whatever the site's language
  useEffect(() => {
    if (isOpen && step === 'lang') ensureAstroFont();
  }, [isOpen, step]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setStep(firstStep);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
    // Unmount the question once closed, so it can't fire again later
    if (!isOpen) {
      clearTimeout(pickTimer.current);
      setPicked(null);
      setStep('lang');
      setKeyboardUsed(false);
    }
  }, [isOpen]);

  const chooseLanguage = (chosen) => {
    setPicked(null);
    setPendingLang(chosen);
    setStep('check');
  };

  // A tap shows on the card first (pop + check), then the question opens
  const pickLanguage = (chosen) => {
    if (picked) return;
    setPicked(chosen);
    pickTimer.current = setTimeout(() => chooseLanguage(chosen), reduceMotion ? 150 : 420);
  };

  const cardState = (lang) => {
    if (!picked) return '';
    return picked === lang ? 'lang-card-picked' : 'lang-card-dimmed';
  };

  // Esc: from the question it goes back to the cards, or skips it if that is
  // where this visit started. From the cards, a new visit picks English (the
  // old default) and asks the question; when reopened from the nav it lets
  // the dialog close (see handleClose).
  const handleCancel = (event) => {
    if (step === 'check') {
      if (knownLang) return;
      event.preventDefault();
      setStep('lang');
    } else if (isWelcome) {
      event.preventDefault();
      if (!picked) chooseLanguage(knownLang ?? 'en'); // a tapped card is already on its way
    }
  };

  // Reached on Esc from the nav-opened cards, or if the browser closes the
  // dialog itself (repeated Esc). Never lock visitors out: a new visit
  // enters in the language picked, otherwise nothing changes.
  const handleClose = () => {
    if (!isOpen) return;
    if (isWelcome) onSelectLanguage(pendingLang);
    else onDismiss();
  };

  const handleSolved = () => onComplete(pendingLang);

  const gateCopy = CONTENT.en.gate;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lang-gate-heading"
      onCancel={handleCancel}
      onClose={handleClose}
      onKeyDown={() => setKeyboardUsed(true)}
      className={`m-auto max-h-[90vh] max-h-[90dvh] w-[min(92vw,42rem)] rounded-3xl bg-transparent p-0 text-slate-50 outline-none ${
        // The keyboard opens with the question: on phones it sits at the top, clear of it
        step === 'check' ? 'max-sm:mt-4' : ''
      }`}
    >
      {/* clip, not hidden: focusing the answer box could scroll a hidden box and cut off its top */}
      <div className="relative flex max-h-[90vh] max-h-[90dvh] flex-col overflow-hidden supports-[overflow:clip]:overflow-clip rounded-3xl glass-surface border-cyan-400/25">
        {/* Decorative Ambient Glow & Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #06b6d4, #2563eb)' }}
        />
        <span
          aria-hidden="true"
          className="font-math italic pointer-events-none select-none absolute -bottom-10 -right-3 text-[9.5rem] leading-none text-cyan-300/[0.07]"
        >
          ∑
        </span>

        {/* Scrolls when the screen is short or zoomed; keyed so each step starts at the top */}
        <div
          key={step}
          className={`relative z-10 min-h-0 overflow-y-auto overscroll-contain p-5 outline-none sm:p-8 short:p-4 ${keyboardUsed ? 'is-keyboard' : ''}`}
        >
        {step === 'check' ? (
          <MathCheck
            copy={CONTENT[pendingLang].mathCheck}
            isSi={pendingLang === 'si'}
            onBack={() => setStep('lang')}
            onSolved={handleSolved}
            onSkip={() => onSelectLanguage(pendingLang)}
          />
        ) : (
        <>
        {/* Brand Header */}
        <div className="relative z-10 flex flex-col items-center text-center space-y-3">
          <h1
            id="lang-gate-heading"
            className="space-y-1 pt-1"
            style={{ textWrap: 'balance' }}
          >
            <span className="block font-display-en text-2xl sm:text-3xl font-extrabold text-slate-50">
              {gateCopy.titleEn}
            </span>
            <span className="block font-display-si text-xl sm:text-2xl font-bold text-gradient-quantum">
              {gateCopy.titleSi}
            </span>
          </h1>

          <p className="text-sm text-slate-400 max-w-md leading-body short:hidden">
            {gateCopy.subtitle}
          </p>
        </div>

        {/* "Pick one" hint: says it even before the animation is noticed */}
        <p className="relative z-10 mt-5 short:mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-medium text-cyan-200">
          <ChevronsDown aria-hidden="true" className="lang-hint-arrow h-4 w-4 text-amber-300" />
          <span>{gateCopy.pickHintSi}</span>
          <span aria-hidden="true" className="hidden sm:inline text-slate-500">·</span>
          <span className="basis-full text-center sm:basis-auto">{gateCopy.pickHint}</span>
        </p>

        {/* On phones the cards are rows (icon beside the words), so both are on
            the first screen. Language cards: they take turns to lift, glow and shine until one is
            tapped; the tapped card pops with a check, then the question opens */}
        <div
          className={`lang-choices relative z-10 mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3.5 ${
            picked ? 'is-picked' : ''
          }`}
        >
          {/* Sinhala Option */}
          <button
            type="button"
            onClick={() => pickLanguage('si')}
            autoFocus
            className={`lang-card ${cardState('si')} group relative flex items-center gap-3.5 rounded-2xl border border-cyan-400/25 bg-slate-900/75 p-4 sm:flex-col sm:items-stretch sm:justify-between sm:gap-0 sm:p-5 short:p-3.5 text-left hover:border-cyan-300/60 hover:bg-slate-900/95 focus-visible:ring-2 focus-visible:ring-cyan-400 outline-none cursor-pointer`}
            style={{
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.12)',
            }}
          >
            <CardEffects isPicked={picked === 'si'} />
            <div className="flex shrink-0 items-center justify-between sm:mb-3 sm:w-full short:mb-1.5">
              <span aria-hidden="true" className="lang-card-icon inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-quantum font-math italic text-lg font-bold text-white shadow-md">
                f(x)
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-cyan-400/10 border border-cyan-400/25 px-2.5 py-0.5 font-tabular text-xs text-cyan-300">
                {si('සිංහල')}
                <ArrowUpRight aria-hidden="true" className="lang-cue-arrow w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
            <div>
              <div className="astro-display text-xl font-bold text-slate-50 mb-1">
                {gateCopy.siCardTitle}
              </div>
              <p className="text-sm text-slate-400 leading-body">
                {gateCopy.siCardSub}
              </p>
            </div>
          </button>

          {/* English Option: blue, and its turn comes half a cycle later */}
          <button
            type="button"
            onClick={() => pickLanguage('en')}
            className={`lang-card ${cardState('en')} group relative flex items-center gap-3.5 rounded-2xl border border-blue-400/25 bg-slate-900/75 p-4 sm:flex-col sm:items-stretch sm:justify-between sm:gap-0 sm:p-5 short:p-3.5 text-left hover:border-blue-300/60 hover:bg-slate-900/95 focus-visible:ring-2 focus-visible:ring-cyan-400 outline-none cursor-pointer`}
            style={{
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.12)',
              '--cue-rgb': '96 165 250',
              '--cue-delay': '2.2s',
            }}
          >
            <CardEffects isPicked={picked === 'en'} />
            <div className="flex shrink-0 items-center justify-between sm:mb-3 sm:w-full short:mb-1.5">
              <span aria-hidden="true" className="lang-card-icon inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-quantum font-math italic text-lg font-bold text-white shadow-md">
                f(x)
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-blue-400/10 border border-blue-400/25 px-2.5 py-0.5 font-tabular text-xs text-blue-300">
                EN
                <ArrowUpRight aria-hidden="true" className="lang-cue-arrow w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
            <div>
              <div className="font-display-en text-lg font-bold text-slate-50 mb-1">
                {gateCopy.enCardTitle}
              </div>
              <p className="text-sm text-slate-400 leading-body">
                {gateCopy.enCardSub}
              </p>
            </div>
          </button>
        </div>

        <p className="relative z-10 mt-5 text-center text-sm text-slate-400 leading-body">
          {gateCopy.note} · {si('ඉහළ මෙනුවෙන් ඕනෑම විටක භාෂාව වෙනස් කළ හැක.')}
        </p>
        </>
        )}
        </div>
      </div>
    </dialog>
  );
}
