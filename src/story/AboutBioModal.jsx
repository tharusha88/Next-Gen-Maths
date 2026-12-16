import React, { forwardRef, useEffect, useId, useImperativeHandle, useRef } from 'react';
import { Sparkles, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/teacherContent';

/**
 * Native top-layer <dialog> showing Sir's full biography and vision without
 * adding scroll height or breaking the mountain scrollytelling rhythm.
 */
const AboutBioModal = forwardRef(function AboutBioModal({ bio, isSi }, ref) {
  const dialogRef = useRef(null);
  const scrollBodyRef = useRef(null);
  const titleId = useId();
  const portrait = SITE_CONFIG.teacherAboutPhoto;

  useImperativeHandle(ref, () => ({
    open() {
      const dialog = dialogRef.current;
      if (!dialog || dialog.open) return;
      dialog.showModal();
      if (scrollBodyRef.current) {
        scrollBodyRef.current.scrollTop = 0;
      }
    },
  }));

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype) {
      return undefined;
    }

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

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: 'any' }}
      aria-labelledby={titleId}
      className="m-auto max-h-[88vh] max-h-[88dvh] w-[min(92vw,44rem)] rounded-3xl bg-transparent p-0 text-slate-50 outline-none"
    >
      <div className="relative flex max-h-[88vh] max-h-[88dvh] flex-col overflow-hidden supports-[overflow:clip]:overflow-clip rounded-3xl glass-surface border-cyan-400/25">
        {/* Decorative Ambient Glow & Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #06b6d4, #2563eb)' }}
        />
        <span
          aria-hidden="true"
          className="font-math pointer-events-none absolute -bottom-10 -right-3 select-none text-[9.5rem] italic leading-none text-cyan-300/[0.06]"
        >
          π
        </span>

        {/* Pinned Modal Header */}
        <div className="relative z-10 flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8 sm:py-5">
          <div className="flex min-w-0 items-center gap-3.5">
            <picture className="block h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-amber-300/35 shadow-md sm:h-14 sm:w-14">
              <source type="image/webp" srcSet={portrait.replace(/\.jpe?g$/i, '-sm.webp')} />
              <img
                src={portrait}
                alt={isSi ? 'සශික දහනායක' : 'Sashika Dahanayake'}
                width="112"
                height="112"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </picture>
            <div className="min-w-0">
              <h2
                id={titleId}
                className={`${
                  isSi ? 'font-display-si' : 'font-display-en'
                } truncate text-2xl font-extrabold leading-heading text-white sm:text-3xl`}
              >
                {bio.title}
              </h2>
              <p className="mt-0.5 text-xs font-medium leading-snug text-cyan-300 sm:text-sm">
                {bio.subtitle}
              </p>
            </div>
          </div>

          <form method="dialog" className="shrink-0">
            <button
              type="submit"
              autoFocus
              aria-label={isSi ? 'වසන්න' : 'Close'}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/12 bg-slate-900/80 text-slate-300 outline-none transition-colors hover:border-cyan-400/40 hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </form>
        </div>

        {/* Scrollable Biography & Vision Body */}
        <div
          ref={scrollBodyRef}
          tabIndex={0}
          role="region"
          aria-labelledby={titleId}
          className="relative z-10 min-h-0 space-y-6 overflow-y-auto overscroll-contain px-5 py-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 sm:px-8 sm:py-6"
        >
          <div className="space-y-4">
            {bio.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                style={{ textWrap: 'pretty' }}
                className={
                  index === 0
                    ? 'text-base font-medium leading-body text-white sm:text-lg'
                    : 'text-base leading-body text-slate-200'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Highlighted My Vision Card */}
          <div className="space-y-3.5 rounded-2xl glass-surface-gold p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <Sparkles aria-hidden="true" className="h-5 w-5 shrink-0 text-amber-300" />
              <h2
                className={`${
                  isSi ? 'font-display-si' : 'font-display-en'
                } text-xl font-bold leading-heading text-amber-200 sm:text-2xl`}
              >
                {bio.visionTitle}
              </h2>
            </div>

            <div className="space-y-3">
              {bio.visionParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  style={{ textWrap: 'pretty' }}
                  className="text-base leading-body text-slate-100"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <p className="border-t border-amber-300/20 pt-3 text-sm font-bold leading-body text-amber-300 sm:text-base">
              {bio.motto}
            </p>
          </div>
        </div>

        {/* Pinned Footer Close Action for easy mobile reach */}
        <div className="relative z-10 flex shrink-0 justify-end border-t border-white/10 bg-slate-950/45 px-5 py-3.5 sm:px-8">
          <form method="dialog">
            <button
              type="submit"
              className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/8 px-5 text-sm font-semibold text-slate-100 outline-none transition-colors hover:border-cyan-400/40 hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {bio.closeLabel}
            </button>
          </form>
        </div>
      </div>
    </dialog>
  );
});

export default AboutBioModal;
