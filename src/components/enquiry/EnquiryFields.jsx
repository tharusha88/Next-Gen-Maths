import React from 'react';
import { CircleAlert } from 'lucide-react';
import { si } from '../../utils/astroSinhala';

const labelStyle = 'text-sm font-semibold text-slate-100';

function FieldError({ id, children }) {
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-rose-300">
      <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{si(children)}</span>
    </p>
  );
}

/** One line of text. 16 px on purpose: iPhones zoom in on anything smaller. */
export function TextField({ field, id, value, error, onChange, enterKeyHint }) {
  const describedBy = [field.hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');

  return (
    <div>
      <label htmlFor={id} className={labelStyle}>
        {si(field.label)}
      </label>
      <input
        id={id}
        name={field.key}
        type="text"
        autoComplete="off"
        enterKeyHint={enterKeyHint}
        maxLength={100}
        value={value}
        onChange={(e) => onChange(field.key, e.target.value)}
        aria-required="true"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={`mt-1.5 block min-h-12 w-full rounded-xl border bg-slate-950/60 px-4 text-base text-white caret-cyan-300 outline-none transition-colors focus:ring-4 ${
          error
            ? 'border-rose-400/80 ring-rose-400/25'
            : 'border-slate-400/45 ring-cyan-400/25 hover:border-slate-300/60 focus:border-cyan-300'
        }`}
      />
      {field.hint && (
        <p id={`${id}-hint`} style={{ textWrap: 'pretty' }} className="mt-1.5 text-xs leading-relaxed text-slate-400">
          {si(field.hint)}
        </p>
      )}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}

const COLUMNS = { 2: 'grid-cols-2', 3: 'grid-cols-3', 6: 'grid-cols-6' };

/** One choice out of a few, all in view: radio buttons drawn as the site's chips. */
export function ChoiceField({ field, id, value, error, onChange }) {
  return (
    <fieldset aria-describedby={error ? `${id}-error` : undefined} className="min-w-0">
      <legend className={labelStyle}>{si(field.label)}</legend>
      <div className={`mt-1.5 grid gap-2 ${COLUMNS[field.options.length]}`}>
        {field.options.map((option, idx) => (
          <label key={option} className="relative">
            <input
              // The first one takes the focus when nothing is chosen yet
              id={idx === 0 ? id : undefined}
              type="radio"
              name={id}
              value={option}
              checked={value === option}
              onChange={() => onChange(field.key, option)}
              aria-invalid={error ? true : undefined}
              className="peer absolute inset-0 z-10 h-full w-full cursor-pointer appearance-none rounded-xl outline-none"
            />
            <span
              className={`flex min-h-11 items-center justify-center rounded-xl border px-1.5 text-center text-sm leading-snug font-semibold transition-colors peer-focus-visible:ring-4 peer-focus-visible:ring-cyan-400/40 ${
                value === option
                  ? // Underlined too, so the choice doesn't rest on colour alone
                    'border-cyan-300 bg-gradient-quantum text-white underline decoration-2 underline-offset-4'
                  : `bg-slate-950/60 text-slate-300 peer-hover:text-white ${
                      error ? 'border-rose-400/80' : 'border-slate-400/45 peer-hover:border-slate-300/60'
                    }`
              }`}
            >
              {si(option)}
            </span>
          </label>
        ))}
      </div>
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </fieldset>
  );
}
