import React from 'react';

/**
 * The words of hero screen 4: Sir's saying, signed with his name, all in the
 * page's own language. The lines break only where storyContent.js breaks them,
 * so they are sized to fit a phone's width and, on wide screens, to end before
 * the photo: two lines in English, three in Sinhala.
 */
export default function DriveQuote({ t, name, isSi }) {
  return (
    <>
      <h2
        className={`${
          isSi
            ? 'font-display-si text-[length:min(1.875rem,8vw)] lg:text-[length:min(3.5rem,3.5vw,8.5vh)]'
            : 'font-display-en text-[length:min(1.75rem,5.85vw)] lg:text-[length:min(3rem,2.85vw,8.5vh)]'
        } mt-3.5 font-extrabold leading-heading text-white sm:text-4xl short:text-2xl lg:mt-0`}
      >
        {t.lines.map((line, i) => (
          <span key={i} className="block whitespace-nowrap">
            {line}
          </span>
        ))}
      </h2>
      <span aria-hidden="true" className="mt-3 block h-px w-28 bg-gradient-to-r from-cyan-300/70 to-transparent lg:mt-6" />
      <p className="mt-3 text-base font-semibold text-white sm:text-lg lg:mt-4 lg:text-xl">{name}</p>
    </>
  );
}
