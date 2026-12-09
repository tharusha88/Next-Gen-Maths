import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import MathBackdrop from './components/MathBackdrop';
import LanguageGate from './components/LanguageGate';
import MathLoader from './components/MathLoader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import PhilosophySection from './components/PhilosophySection';
import OfferingsSection from './components/OfferingsSection';
import TimetableSection from './components/TimetableSection';
import InstitutesSection from './components/InstitutesSection';
import Footer from './components/Footer';
import { CONTENT, SITE_CONFIG } from './data/teacherContent';
import { si, ensureAstroFont } from './utils/astroSinhala';

const STORAGE_KEY = 'nextgen_maths_lang';

/**
 * Saved choice wins. Otherwise a Sinhala browser goes straight to Sinhala, and a
 * visitor arriving on a deep link (e.g. /#timetable) skips the language dialog.
 */
function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'si' || saved === 'en') return { lang: saved, ask: false };
  } catch {
    // Storage unavailable (private browsing): fall through
  }
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  if (languages.some((l) => /^si\b/i.test(l || ''))) return { lang: 'si', ask: false };
  return { lang: 'en', ask: window.location.hash.length <= 1 };
}

export default function App() {
  const [initial] = useState(getInitialLanguage);
  const [lang, setLang] = useState(initial.lang);
  // 'welcome': opened on a first visit; 'switch': reopened from the nav. Both ask the maths question.
  const [gate, setGate] = useState(initial.ask ? 'welcome' : null);
  const [loading, setLoading] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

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
  }, []);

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
        {/* Interactive Mathematical Coordinate Blueprint & Spotlight */}
        <MathBackdrop />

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

        <main>
          <HeroSection lang={lang} />
          <AboutSection lang={lang} />
          <PhilosophySection lang={lang} />
          <OfferingsSection lang={lang} />
          <TimetableSection lang={lang} />
          <InstitutesSection lang={lang} />
        </main>

        <Footer lang={lang} />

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
