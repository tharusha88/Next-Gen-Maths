import React, { startTransition, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import LanguageGate from './components/LanguageGate';
import MathLoader from './components/MathLoader';
import Navbar from './components/Navbar';
import StoryPage from './story/StoryPage';
import Footer from './components/Footer';
import { CONTENT, SITE_CONFIG } from './data/teacherContent';
import { si, ensureAstroFont } from './utils/astroSinhala';

const STORAGE_KEY = 'nextgen_maths_lang';

/** The language chosen on an earlier visit; null on a first visit or without storage. */
function getSavedLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'si' || saved === 'en' ? saved : null;
  } catch {
    return null; // Storage unavailable (private browsing)
  }
}

/** What a first visit starts in, behind the language dialog. */
function getBrowserLanguage() {
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  return languages.some((l) => /^si\b/i.test(l || '')) ? 'si' : 'en';
}

export default function App() {
  const [savedLang] = useState(getSavedLanguage);
  const [lang, setLang] = useState(() => savedLang ?? getBrowserLanguage());
  // 'welcome': the way in, on every visit: the language cards then the maths
  // question the first time, straight to the question after that. 'switch':
  // the cards reopened from the nav; null: closed.
  const [gate, setGate] = useState('welcome');
  const [loading, setLoading] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [ctaInView, setCtaInView] = useState(false);
  const [storyBuilt, setStoryBuilt] = useState(false); // every chapter and the footer are on the page

  // A returning visitor gets the story on the first render, so a refresh or a
  // link like /#timetable finds its place. On a first visit it is built once
  // the language page has painted and the browser is idle: on a slow phone,
  // laying out every chapter first held that page back by about a second.
  const [storyMounted, setStoryMounted] = useState(savedLang !== null);
  useEffect(() => {
    if (storyMounted) return undefined;
    const mount = () => startTransition(() => setStoryMounted(true));
    if (gate === null) {
      mount();
      return undefined;
    }
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(mount, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(mount, 400);
    return () => window.clearTimeout(timer);
  }, [gate, storyMounted]);

  useEffect(() => {
    document.documentElement.lang = lang === 'si' ? 'si' : 'en';
  }, [lang]);

  // The Astro 11 display font (and its glyph map) only downloads when Sinhala
  // is on screen (LanguageGate asks for it too, for its cards)
  useEffect(() => {
    if (lang === 'si') ensureAstroFont();
  }, [lang]);

  useEffect(() => {
    const handleScroll = () => setPastHero(window.scrollY > 380);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hide the floating button over base camp and the footer, which have their own WhatsApp links
  useEffect(() => {
    const targets = document.querySelectorAll('[data-chapter="base-camp"], footer');
    if (!targets.length || typeof IntersectionObserver === 'undefined') return undefined;
    const inView = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) inView.add(entry.target);
        else inView.delete(entry.target);
      });
      setCtaInView(inView.size > 0);
    });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [storyBuilt]);

  const handleSelectLanguage = (chosen) => {
    const valid = chosen === 'si' ? 'si' : 'en';
    setLang(valid);
    setGate(null);
    try {
      window.localStorage.setItem(STORAGE_KEY, valid);
    } catch {
      // Ignore storage errors in private browsing
    }
  };

  // Question answered: enter the site behind a short maths loading screen
  const handleGateComplete = (chosen) => {
    handleSelectLanguage(chosen);
    setLoading(true);
  };

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
    >
      <div className="relative min-h-screen overflow-x-clip">
        {/* Bilingual Welcome and maths question (<dialog> Top-Layer Modal) */}
        <LanguageGate
          isOpen={gate !== null}
          isWelcome={gate === 'welcome'}
          knownLang={gate === 'welcome' ? savedLang : null}
          onSelectLanguage={handleSelectLanguage}
          onComplete={handleGateComplete}
          onDismiss={() => setGate(null)}
        />

        <AnimatePresence>
          {loading && (
            <MathLoader key="math-loader" label={CONTENT[lang].mathCheck.loading} onDone={() => setLoading(false)} />
          )}
        </AnimatePresence>

        <Navbar
          lang={lang}
          onChangeLang={handleSelectLanguage}
          onReopenGate={() => setGate('switch')}
        />

        {/* The story: night sky behind, chapters 1–6 in <main> */}
        {storyMounted && (
          <StoryPage lang={lang} ready={gate === null && !loading} onBuilt={() => setStoryBuilt(true)}>
            <Footer lang={lang} />
          </StoryPage>
        )}

        {/* Floating WhatsApp button: after the hero, hidden over base camp and the footer */}
        {pastHero && !ctaInView && (
          <a
            href={SITE_CONFIG.contacts.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 sm:right-5 z-30 btn-specular bg-gradient-whatsapp inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-full px-3.5 text-sm font-semibold text-white shadow-2xl sm:px-5 short:px-3.5"
          >
            <MessageCircle aria-hidden="true" className="h-5 w-5" />
            <span className="sr-only sm:not-sr-only short:sr-only">
              {lang === 'si' ? si('WhatsApp සහාය') : 'WhatsApp Support'}
            </span>
          </a>
        )}
      </div>
    </MotionConfig>
  );
}
