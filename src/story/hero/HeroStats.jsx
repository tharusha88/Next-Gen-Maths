import React from 'react';

/**
 * The proof under the hero's buttons: three figures in a row. Very narrow
 * phones get one line for each instead. On phones and tablets both hero
 * screens show it, so they are equally tall and neither ends in empty sky.
 */
export default function HeroStats({ stats, className = '' }) {
  return (
    <ul className={`grid w-full grid-cols-1 gap-2.5 min-[350px]:grid-cols-3 sm:gap-4 ${className}`}>
      {stats.map((stat) => (
        <li
          key={stat.value}
          className="flex items-baseline gap-3 rounded-2xl glass-surface p-3 min-[350px]:block sm:p-5"
        >
          <span className="block whitespace-nowrap font-display-en text-2xl font-extrabold leading-none text-gradient-quantum sm:text-3xl">
            {stat.value}
          </span>
          <span className="block text-xs leading-snug text-slate-300 min-[350px]:mt-2 sm:mt-2.5 sm:text-sm sm:leading-body">
            {stat.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
