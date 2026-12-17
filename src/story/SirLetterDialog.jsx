import React, { useEffect, useRef } from 'react';
import { MessageCircle, Sparkles, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/teacherContent';

/**
 * Native top-layer <dialog> modal presenting Sir's complete personal letter
 * to parents and students ("My Teaching Philosophy" / "මගේ ඉගැන්වීමේ දර්ශනය")
 * without adding scroll height over the mountain climb.
 */
export default function SirLetterDialog({ isOpen, onClose, letter, isSi }) {
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);

  // Declarative light-dismiss (`closedby="any"`) + pointer fallback for browsers without closedBy
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    dialog.setAttribute('closedby', 'any');
    if ('closedBy' in HTMLDialogElement.prototype) return undefined;

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (event) => {
      pressedOutside = event.target === dialog && isOutside(event);
    };
    const onPointerUp = (event) => {
      if (pressedOutside && event.target === dialog && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const portrait = SITE_CONFIG.teacherAboutPhoto;
  const teacherName = isSi ? SITE_CONFIG.teacherFullName.si : SITE_CONFIG.teacherFullName.en;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="sir-letter-heading"
      onClose={onClose}
      className="m-auto max-h-[88vh] max-h-[88dvh] w-[min(94vw,46rem)] rounded-3xl bg-transparent p-0 text-slate-50 outline-none"
    >
      <div className="relative flex max-h-[88vh] max-h-[88dvh] flex-col overflow-hidden supports-[overflow:clip]:overflow-clip rounded-3xl glass-surface border-amber-300/30">
        {/* Warm ambient glow & mathematical watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #f59e0b, #06b6d4)' }}
        />
        <span
          aria-hidden="true"
          className="font-math italic pointer-events-none select-none absolute -bottom-10 -right-3 text-[9rem] leading-none text-amber-300/[0.06]"
        >
          ∑
        </span>

        {/* Modal Header */}
        <div className="relative z-10 flex shrink-0 items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8 sm:py-5">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-amber-300 uppercase">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{letter.eyebrow}</span>
            </span>
            <h2
              id="sir-letter-heading"
              className={`${isSi ? 'font-display-si text-2xl sm:text-3xl' : 'font-display-en text-2xl sm:text-3xl'} font-extrabold leading-heading text-white`}
            >
              {letter.title}
            </h2>
          </div>

          <form method="dialog" className="shrink-0">
            <button
              type="submit"
              autoFocus
              aria-label={isSi ? 'පණිවිඩය වසන්න' : 'Close letter'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-slate-900/80 text-slate-300 transition-colors hover:border-amber-300/50 hover:text-white focus-visible:ring-2 focus-visible:ring-amber-300 outline-none cursor-pointer"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </form>
        </div>

        {/* Scrollable Letter Body */}
        <div
          ref={bodyRef}
          tabIndex={0}
          role="region"
          aria-labelledby="sir-letter-heading"
          className="relative z-10 max-h-[36rem] min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300 sm:px-8"
        >
          <p className="text-lg font-bold text-amber-200 sm:text-xl">
            {letter.salutation}
          </p>

          <div className="space-y-4 text-base leading-body text-slate-200">
            {letter.paragraphs.map((para, idx) => (
              <p key={idx} style={{ textWrap: 'pretty' }}>
                {para}
              </p>
            ))}
          </div>

          {/* My Belief Highlight Card */}
          <div className="rounded-2xl glass-surface-gold p-5 space-y-3.5">
            <div className="text-xs font-bold tracking-wider text-amber-300 uppercase">
              {letter.beliefTitle}
            </div>
            <p className="text-base font-semibold leading-body text-white sm:text-lg">
              {letter.beliefLead}
            </p>
            <ul className="flex flex-wrap gap-2">
              {letter.beliefPillars.map((pillar, idx) => (
                <li
                  key={idx}
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-200/30 bg-[#1b1240]/80 px-3 py-1.5 text-sm font-semibold text-amber-100"
                >
                  <span aria-hidden="true" className="font-math italic text-amber-300">
                    {idx + 1}.
                  </span>
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm font-semibold text-amber-200">
              {letter.beliefTransform}
            </p>
          </div>

          {/* A Thought to Remember */}
          <blockquote className="border-l-2 border-cyan-300/60 pl-4 space-y-1.5">
            <div className="text-xs font-bold tracking-wider text-cyan-300 uppercase">
              {letter.thoughtTitle}
            </div>
            <p
              style={{ textWrap: 'pretty' }}
              className={`${isSi ? 'text-base' : 'font-math text-lg italic'} leading-body text-slate-100`}
            >
              {letter.thoughtQuote}
            </p>
          </blockquote>

          {/* Educator Sign-off */}
          <div className="flex items-center gap-3.5 pt-2">
            <picture className="shrink-0">
              <source type="image/webp" srcSet={portrait.replace(/\.jpe?g$/i, '-sm.webp')} />
              <img
                src={portrait}
                alt=""
                width="48"
                height="48"
                loading="lazy"
                className="h-12 w-12 rounded-2xl border border-amber-200/35 object-cover object-top"
              />
            </picture>
            <div className="leading-snug">
              <div className="text-base font-bold text-white">{teacherName}</div>
              <div className="text-xs text-slate-400">
                {isSi ? 'ගණිත දේශක · Nextgen Maths' : 'Mathematics Educator · Nextgen Maths'}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="relative z-10 flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-slate-950/45 px-5 py-3.5 sm:px-8">
          <a
            href={SITE_CONFIG.contacts.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-specular bg-gradient-whatsapp inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            <span>{letter.whatsappCta}</span>
          </a>

          <form method="dialog">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-white/8 px-5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-cyan-400 outline-none cursor-pointer"
            >
              {letter.closeLabel}
            </button>
          </form>
        </div>
      </div>
    </dialog>
  );
}
