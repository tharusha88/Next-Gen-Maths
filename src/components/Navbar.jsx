import React from 'react';
import { CONTENT } from '../data/teacherContent';
import { SHOW_REVIEWS } from '../data/storyReviews';
import TopBar from './topbar/TopBar';

export default function Navbar({ lang, onChangeLang, onReopenGate }) {
  const t = CONTENT[lang].nav;

  // Same order as the page
  const links = [
    { href: '#about', label: t.about },
    { href: '#philosophy', label: t.philosophy },
    { href: '#programs', label: t.offerings },
    // Hidden with the reviews themselves
    ...(SHOW_REVIEWS ? [{ href: '#reviews', label: t.reviews }] : []),
    { href: '#timetable', label: t.timetable },
    { href: '#institutes', label: t.institutes },
    // The footer
    { href: '#contact', label: t.contact },
  ];

  return (
    <TopBar lang={lang} links={links} lmsLabel={t.lmsLogin} onChangeLang={onChangeLang} onReopenGate={onReopenGate} />
  );
}
