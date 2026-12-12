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

/**
 * The page behind the language dialog starts in the last language chosen,
 * else the browser's language. The dialog itself opens on every page load.
 */
function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'si' || saved === 'en') return saved;
  } catch {
    // Storage unavailable (private browsing): fall back to the browser language
  }
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  return languages.some((l) => /^si\b/i.test(l || '')) ? 'si' : 'en';
}

export default function App() {
  const [lang, setLang] = useState(getInitialLanguage);
  // Every page load (opening the link, a new tab, a refresh) starts at the
  // language dialog. 'welcome': opened on load; 'switch': reopened from the
  // nav. Both ask the maths question.
  const [gate, setGate] = useState('welcome');
  const [loading, setLoading] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  // The story is built once the language page has painted and the browser is
  // idle, not before: on a slow phone, laying out every chapter first held
  // the language page back by about a second. If the visitor is through the
  // language page sooner, it is built straight away.
  const [storyMounted, setStoryMounted] = useState(false);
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

  // The Astro 11 display font (and its glyph map) only downloads when Sinhala is on screen
  useEffect(() => {
    if (lang === 'si' || gate) ensureAstroFont();
  }, [lang, gate]);

  useEffect(() => {
    const handleScroll = () => setPastHero(window.scrollY > 380);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hide the floating button over the footer, which has its own WhatsApp link
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, [storyMounted]);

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
        {/* First-visit Bilingual Welcome (<dialog> Top-Layer Modal) */}
        <LanguageGate
          isOpen={gate !== null}
          isWelcome={gate === 'welcome'}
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
          <>
            <StoryPage lang={lang} ready={gate === null && !loading} />
            <Footer lang={lang} />
          </>
        )}

        {/* Floating WhatsApp button: after the hero, hidden over the footer */}
        {pastHero && !footerVisible && (
          <a
            href={SITE_CONFIG.contacts.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-30 btn-specular bg-gradient-whatsapp inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-full px-3.5 text-sm font-semibold text-white shadow-2xl sm:px-5"
          >
            <MessageCircle aria-hidden="true" className="h-5 w-5" />
            <span className="sr-only sm:not-sr-only">
              {lang === 'si' ? si('WhatsApp සහාය') : 'WhatsApp Support'}
            </span>
          </a>
        )}
      </div>
    </MotionConfig>
  );
}
