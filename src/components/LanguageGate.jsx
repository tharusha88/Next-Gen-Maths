import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { CONTENT, SITE_CONFIG } from '../data/teacherContent';
import { si } from '../utils/astroSinhala';
import MathCheck from './MathCheck';

/**
 * Native top-layer <dialog> language selector.
 * Every pick (first visit or reopened from the nav) asks a short sum; the
 * answer calls onComplete, which switches language and plays the maths loader.
 * Esc never traps anyone: on the first visit (isWelcome) it means English,
 * when reopened from the nav it closes and keeps the current language.
 */
export default function LanguageGate({ isOpen, isWelcome, onSelectLanguage, onComplete, onDismiss }) {
  const dialogRef = useRef(null);
  const [step, setStep] = useState('lang'); // lang | check
  const [pendingLang, setPendingLang] = useState('en');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setStep('lang');
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
    // Unmount the question once closed, so it can't fire again later
    if (!isOpen) setStep('lang');
  }, [isOpen]);

  const chooseLanguage = (chosen) => {
    setPendingLang(chosen);
    setStep('check');
  };

  // Esc: from the question it goes back to the cards. From the cards, the
  // first visit picks English (the old default) and asks the question; when
  // reopened from the nav it lets the dialog close (see handleClose).
  const handleCancel = (event) => {
    if (step === 'check') {
      event.preventDefault();
      setStep('lang');
    } else if (isWelcome) {
      event.preventDefault();
      chooseLanguage('en');
    }
  };

  // Reached on Esc from the nav-opened cards, or if the browser closes the
  // dialog itself (repeated Esc). Never lock visitors out: the first visit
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
      className="m-auto w-[min(92vw,42rem)] rounded-3xl bg-transparent p-0 text-slate-50 outline-none"
    >
      <div className="relative overflow-hidden rounded-3xl p-5 sm:p-8 glass-surface border-cyan-400/25">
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

        {step === 'check' ? (
          <MathCheck
            copy={CONTENT[pendingLang].mathCheck}
            isSi={pendingLang === 'si'}
            onBack={() => setStep('lang')}
            onSolved={handleSolved}
          />
        ) : (
        <>
        {/* Brand Header */}
        <div className="relative z-10 flex flex-col items-center text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-medium text-amber-200">
            <Sparkles aria-hidden="true" className="w-3.5 h-3.5 text-amber-300" />
            <span>{SITE_CONFIG.brandName} · Hybrid Learning Portal</span>
          </div>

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

          <p className="text-sm text-slate-400 max-w-md leading-body">
            {gateCopy.subtitle}
          </p>
        </div>

        {/* Dual Medium / Language Choice Cards */}
        <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Sinhala Option */}
          <button
            type="button"
            onClick={() => chooseLanguage('si')}
            autoFocus
            className="group relative flex flex-col justify-between rounded-2xl border border-cyan-400/25 bg-slate-900/75 p-5 text-left transition-colors hover:border-cyan-300/60 hover:bg-slate-900/95 focus-visible:ring-2 focus-visible:ring-cyan-400 outline-none cursor-pointer"
            style={{
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.12)',
            }}
          >
            <div className="flex items-center justify-between w-full mb-3">
              <span aria-hidden="true" className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-quantum font-display-si text-lg font-extrabold text-white shadow-md">
                {si('සිං')}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-cyan-400/10 border border-cyan-400/25 px-2.5 py-0.5 font-tabular text-xs text-cyan-300">
                {si('සිංහල')}
                <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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

          {/* English Option */}
          <button
            type="button"
            onClick={() => chooseLanguage('en')}
            className="group relative flex flex-col justify-between rounded-2xl border border-blue-400/25 bg-slate-900/75 p-5 text-left transition-colors hover:border-blue-300/60 hover:bg-slate-900/95 focus-visible:ring-2 focus-visible:ring-cyan-400 outline-none cursor-pointer"
            style={{
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.12)',
            }}
          >
            <div className="flex items-center justify-between w-full mb-3">
              <span aria-hidden="true" className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-quantum font-math italic text-lg font-bold text-white shadow-md">
                f(x)
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-400/10 border border-blue-400/25 px-2.5 py-0.5 font-tabular text-xs text-blue-300">
                EN
                <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
    </dialog>
  );
}
