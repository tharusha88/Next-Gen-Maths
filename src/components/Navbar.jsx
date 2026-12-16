import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Menu, X, Languages } from 'lucide-react';
import { CONTENT, SITE_CONFIG } from '../data/teacherContent';
import { si } from '../utils/astroSinhala';

const DESKTOP_NAV_QUERY = '(min-width: 1280px)';

/**
 * "සිං" on the English page, in the phone's own Sinhala font: the web font
 * would be a 150 KB download for this one word.
 */
function SinhalaLabel() {
  return <span className="font-system-si">සිං</span>;
}

export default function Navbar({ lang, onChangeLang, onReopenGate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const t = CONTENT[lang].nav;
  const otherLang = lang === 'si' ? 'en' : 'si';
  // Plain strings: CONTENT's Sinhala values are elements and can't go in attributes
  const isSi = lang === 'si';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the drawer on Escape, on a tap outside the header, or once the desktop nav takes over
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (e) => {
      if (!headerRef.current?.contains(e.target)) setMobileOpen(false);
    };
    const mq = window.matchMedia(DESKTOP_NAV_QUERY);
    const onMq = (e) => e.matches && setMobileOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    mq.addEventListener('change', onMq);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      mq.removeEventListener('change', onMq);
    };
  }, [mobileOpen]);

  const navLinks = [
    { href: '#about', label: t.about },
    { href: '#philosophy', label: t.philosophy },
    { href: '#programs', label: t.offerings },
    { href: '#timetable', label: t.timetable },
    { href: '#institutes', label: t.institutes },
  ];

  return (
    // A phone held sideways is only about 360px tall: the bar stays at the top
    // of the page there instead of covering a fifth of the screen
    <header
      ref={headerRef}
      className="sticky top-0 z-40 px-3 pt-3 sm:px-8 sm:pt-4 short:relative short:pt-2 pointer-events-none"
    >
      {/* Same padding in both states so the sticky bar never changes height on scroll */}
      <div
        className={`pointer-events-auto mx-auto max-w-[90rem] rounded-2xl px-3.5 py-2.5 sm:px-6 sm:py-3 short:py-1.5 transition-colors duration-200 ${
          scrolled
            ? 'site-bar glass-surface border-cyan-400/20'
            : 'border border-white/10 bg-slate-950/55 md:backdrop-blur-md'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Brand Lockup (shrinks and truncates before anything else is pushed off-screen) */}
          <a
            href="#"
            className="flex min-h-11 min-w-0 items-center gap-2 rounded-xl outline-none sm:gap-2.5 focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-quantum font-math italic text-lg font-bold text-white shadow-md"
              style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35)' }}
            >
              ∑
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display-en text-[length:min(1rem,4.4vw)] font-extrabold tracking-tight text-slate-50 sm:text-lg">
                Nextgen <span className="font-bold text-cyan-300">Maths</span>
              </span>
              <span className="block truncate text-xs text-slate-400">
                {SITE_CONFIG.teacherShortName[lang]}
              </span>
            </span>
          </a>

          {/* Desktop Navigation (from 1280px so long Sinhala labels never wrap) */}
          <nav aria-label={isSi ? 'ප්‍රධාන මෙනුව' : 'Primary'} className="hidden xl:flex items-center gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-10 items-center whitespace-nowrap rounded-xl px-3 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {/* Phones: one tap switches to the other language */}
            <button
              type="button"
              onClick={() => onChangeLang(otherLang)}
              lang={otherLang}
              aria-label={otherLang === 'si' ? 'සිංහල භාෂාවට මාරු වන්න' : 'Switch to English'}
              className="sm:hidden inline-flex h-11 min-w-11 items-center justify-center rounded-xl border border-white/12 bg-slate-900/85 px-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/40 cursor-pointer"
            >
              {otherLang === 'si' ? <SinhalaLabel /> : 'EN'}
            </button>

            {/* Tablet & Desktop: segmented language toggle */}
            <div
              role="group"
              aria-label={isSi ? 'වෙබ් අඩවියේ භාෂාව තෝරන්න' : 'Select website language'}
              className="hidden sm:flex items-center rounded-xl border border-white/12 bg-slate-900/85 p-0.5 text-xs"
            >
              {['si', 'en'].map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    aria-pressed={active}
                    lang={code}
                    className={`relative z-10 inline-flex h-10 min-w-11 items-center justify-center rounded-[10px] px-2.5 xl:h-9 xl:min-w-10 font-semibold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-lang"
                        transition={{ type: 'spring', duration: 0.3, bounce: 0 }}
                        className="absolute inset-0 -z-10 rounded-[10px] bg-gradient-quantum"
                      />
                    )}
                    {code === 'si' ? (isSi ? si('සිං') : <SinhalaLabel />) : 'EN'}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={onReopenGate}
                title={isSi ? 'භාෂා තේරීම විවෘත කරන්න' : 'Open language selector'}
                aria-label={isSi ? 'භාෂා තේරීම් කවුළුව විවෘත කරන්න' : 'Open language selection dialog'}
                className="hidden md:inline-flex h-10 w-11 items-center xl:h-9 xl:w-9 justify-center rounded-[10px] text-slate-400 transition-colors hover:text-cyan-300 cursor-pointer"
              >
                <Languages aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            {/* Primary Student LMS Button (moves into the drawer on phones) */}
            <a
              href={SITE_CONFIG.lmsLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-specular bg-gradient-quantum hidden sm:inline-flex h-11 items-center xl:h-10 gap-1.5 whitespace-nowrap rounded-xl px-4 text-sm font-semibold text-white"
            >
              <span>{t.lmsLogin}</span>
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 stroke-[2.2]" />
            </a>

            {/* Drawer Trigger */}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={
                mobileOpen
                  ? isSi ? 'මෙනුව වසන්න' : 'Close navigation menu'
                  : isSi ? 'මෙනුව විවෘත කරන්න' : 'Open navigation menu'
              }
              className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-slate-900/80 text-slate-200 transition-colors hover:bg-white/10 cursor-pointer"
            >
              {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

        {/* Expandable Drawer (phones, tablets & small laptops). It floats below
            the bar, so closing it never shifts the section just jumped to. */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.nav
              id="mobile-nav"
              aria-label={isSi ? 'ජංගම මෙනුව' : 'Mobile navigation'}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="pointer-events-auto absolute inset-x-3 top-full mt-2 grid max-h-[calc(100vh-7rem)] max-h-[calc(100dvh-7rem)] grid-cols-2 gap-1.5 overflow-y-auto rounded-2xl border border-cyan-400/20 bg-slate-950/95 p-3 shadow-2xl backdrop-blur-md sm:inset-x-8 short:grid-cols-3 short:max-h-[calc(100dvh-5rem)] xl:hidden"
            >
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-12 items-center rounded-xl px-3 text-base font-medium text-slate-200 sm:text-sm transition-colors hover:bg-white/8"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={SITE_CONFIG.lmsLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:hidden col-span-2 mt-1.5 btn-specular bg-gradient-quantum inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-semibold text-white"
              >
                <span>{t.lmsLogin}</span>
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 stroke-[2.2]" />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
    </header>
  );
}
