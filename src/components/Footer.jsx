import React from 'react';
import { Phone, Youtube, Facebook, MessageCircle, ExternalLink, MapPin } from 'lucide-react';
import { CONTENT, SITE_CONFIG } from '../data/teacherContent';
import { STORY } from '../data/storyContent';
import FooterHorizon from './FooterHorizon';

// 44 px rows on phones and tablets for touch, 32 px on computers to keep the
// footer compact
const linkRow = 'inline-flex min-h-11 min-w-11 lg:min-h-8 items-center gap-2.5 transition-colors';

export default function Footer({ lang }) {
  const t = CONTENT[lang].footer;
  const nav = CONTENT[lang].nav;
  const year = new Date().getFullYear();
  // Sinhala headings are in Astro 11, whose thin strokes blur at 14 px
  const heading = `font-display-en ${lang === 'si' ? 'text-xl lg:text-lg' : 'text-sm'} font-bold text-slate-100`;

  const quickLinks = [
    { href: '#about', label: nav.about },
    { href: '#philosophy', label: nav.philosophy },
    { href: '#programs', label: nav.offerings },
    { href: '#timetable', label: nav.timetable },
    { href: '#institutes', label: nav.institutes },
  ];

  return (
    // "Contact us" in the top bar leads here; phones skip most of the photo, so
    // that the numbers are on the screen too
    <footer id="contact" className="site-footer max-md:-scroll-mt-24 short:-scroll-mt-40 relative isolate z-10 pt-(--head) pb-6 px-5 sm:px-10 lg:px-12">
      <FooterHorizon />
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 lg:gap-10 pb-8 border-b border-white/10">
          {/* Brand Column */}
          <div className="sm:col-span-2 md:col-span-5 xl:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-quantum font-math italic text-lg font-bold text-white"
                style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35)' }}
              >
                ∑
              </span>
              <div>
                <div className="font-display-en text-lg font-extrabold text-white">
                  Nextgen <span className="font-bold text-cyan-300">Maths</span>
                </div>
                <div className="text-sm text-slate-400 mt-0.5">{SITE_CONFIG.teacherFullName[lang]}</div>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-body max-w-sm">{STORY[lang].footerLine}</p>

            <div className="flex items-center gap-2 text-sm text-slate-300">
              <MapPin aria-hidden="true" className="w-4 h-4 text-amber-300 shrink-0" />
              <span>{SITE_CONFIG.contacts.city[lang]}</span>
            </div>
          </div>

          {/* Quick Links: below the contact details on phones */}
          <nav aria-labelledby="footer-quick-links" className="max-sm:order-last md:col-span-3 xl:col-span-2 space-y-2">
            <h2 id="footer-quick-links" className={heading}>{t.quickLinks}</h2>
            <ul className="grid grid-cols-2 gap-x-6 md:block text-sm text-slate-400">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={`${linkRow} hover:text-cyan-300`}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact + Social: stacked, then side by side on wide screens */}
          <div className="md:col-span-4 xl:col-span-6 space-y-5 xl:space-y-0 xl:grid xl:grid-cols-[auto_1fr] xl:gap-10">
            <div className="space-y-2">
              <h2 className={heading}>{t.contactTitle}</h2>
              <ul className="text-sm text-slate-300">
                <li>
                  <a href={`tel:${SITE_CONFIG.contacts.primaryTel}`} className={`${linkRow} font-tabular hover:text-cyan-300`}>
                    <Phone aria-hidden="true" className="w-4 h-4 text-cyan-300 shrink-0" />
                    <span>{SITE_CONFIG.contacts.primaryDisplay} {lang === 'si' ? '(සර්)' : '(Sir)'}</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${SITE_CONFIG.contacts.secondaryTel}`} className={`${linkRow} font-tabular hover:text-cyan-300`}>
                    <Phone aria-hidden="true" className="w-4 h-4 text-cyan-300 shrink-0" />
                    <span>{SITE_CONFIG.contacts.secondaryDisplay}</span>
                  </a>
                </li>
              </ul>
              <div className="flex pt-2">
                <a
                  href={SITE_CONFIG.contacts.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-specular bg-gradient-whatsapp inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-xl max-xl:grow lg:min-h-10 px-4 max-lg:md:px-2.5 max-lg:md:py-1.5 text-sm font-semibold text-white"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  <span>{STORY[lang].light.whatsapp}</span>
                </a>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className={heading}>{t.socialTitle}</h2>
              <ul className="text-sm text-slate-300">
                <li>
                  <a href={SITE_CONFIG.contacts.youtubeUrl} target="_blank" rel="noopener noreferrer" className={`${linkRow} hover:text-red-400`}>
                    <Youtube aria-hidden="true" className="w-4 h-4 text-red-400 shrink-0" />
                    <span>{t.youtubeLabel}</span>
                    <ExternalLink aria-hidden="true" className="h-3 w-3 shrink-0 opacity-60" />
                  </a>
                </li>
                <li>
                  <a href={SITE_CONFIG.contacts.facebookUrl} target="_blank" rel="noopener noreferrer" className={`${linkRow} hover:text-blue-400`}>
                    <Facebook aria-hidden="true" className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>{t.facebookLabel}</span>
                    <ExternalLink aria-hidden="true" className="h-3 w-3 shrink-0 opacity-60" />
                  </a>
                </li>
                <li>
                  <a href={SITE_CONFIG.contacts.whatsappUrl} target="_blank" rel="noopener noreferrer" className={`${linkRow} hover:text-emerald-400`}>
                    <MessageCircle aria-hidden="true" className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{t.whatsappLabel}</span>
                    <ExternalLink aria-hidden="true" className="h-3 w-3 shrink-0 opacity-60" />
                  </a>
                </li>
              </ul>
              <div className="flex pt-2">
                <a
                  href={SITE_CONFIG.lmsLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-specular bg-gradient-quantum inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl max-xl:grow lg:min-h-10 px-4 text-sm font-semibold text-white"
                >
                  <span>{t.enterLms}</span>
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 stroke-[2.2]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright & clazz.lk Hybrid Credit */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-slate-400">
          <p className="leading-body">
            © {year} <span className="text-slate-200 font-medium">{SITE_CONFIG.brandName}</span> —{' '}
            {SITE_CONFIG.teacherFullName[lang]}. {t.rights}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span>{t.poweredBy}</span>
            <a
              href={SITE_CONFIG.poweredByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-cyan-400/25 lg:min-h-8 bg-cyan-400/10 px-3 text-sm font-semibold text-cyan-300 hover:bg-cyan-400/20 transition-colors"
            >
              <span>onelms</span>
              <ExternalLink aria-hidden="true" className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
