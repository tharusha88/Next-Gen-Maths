import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/teacherContent';
import { ENQUIRY_FORM, enquiryLink } from '../../data/enquiryForm';
import { si } from '../../utils/astroSinhala';
import { ChoiceField, TextField } from './EnquiryFields';

const EMPTY = { name: '', grade: '', medium: '', type: '', school: '', area: '' };
const fieldId = (key) => `enquiry-${key}`;

// From 640 px up, these stand two to a row; the rest take the whole row
const HALF_WIDTH = new Set(['medium', 'type', 'school', 'area']);

/**
 * Popup form that writes the WhatsApp message to Sir. Nothing is stored or sent
 * by the site: it opens WhatsApp with the answers typed in, and the visitor
 * presses send there. Closing keeps the answers. A tap outside does not close
 * it, so that a slip does not put a half-filled form away.
 */
export default function ClassEnquiryDialog({ isOpen, onClose, lang }) {
  const copy = ENQUIRY_FORM[lang];
  const isSi = lang === 'si';
  const dialogRef = useRef(null);
  const titleRef = useRef(null);
  const sentRef = useRef(null);
  const [values, setValues] = useState(EMPTY);
  const [invalid, setInvalid] = useState([]); // keys of the fields to fix
  const [sentUrl, setSentUrl] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      // With a mouse, start typing at once. On a phone that would bring up the
      // keyboard over the form before it has been seen.
      const hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      (hasMouse ? document.getElementById(fieldId('name')) : titleRef.current)?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (sentUrl) sentRef.current?.focus();
  }, [sentUrl]);

  const handleChange = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setInvalid((prev) => prev.filter((k) => k !== key));
  };

  const handleClose = () => {
    setSentUrl(null);
    setInvalid([]);
    onClose();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const missing = copy.fields.filter(({ key }) => !values[key].trim()).map(({ key }) => key);
    setInvalid(missing);
    if (missing.length) {
      document.getElementById(fieldId(missing[0]))?.focus();
      return;
    }
    const url = enquiryLink(copy, values, SITE_CONFIG.contacts.whatsappNumber);
    window.open(url, '_blank', 'noopener,noreferrer');
    setSentUrl(url);
  };

  // Choices are kept as their words, which differ by language
  useEffect(() => {
    setValues((prev) => ({ ...prev, medium: '', type: '' }));
    setInvalid([]);
    setSentUrl(null);
  }, [lang]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="enquiry-title"
      aria-describedby="enquiry-intro"
      onClose={handleClose}
      className="m-auto max-h-[92vh] max-h-[92dvh] w-[min(94vw,40rem)] rounded-3xl bg-transparent p-0 text-slate-50 outline-none"
    >
      <div className="glass-surface flex max-h-[92vh] max-h-[92dvh] flex-col overflow-hidden rounded-3xl border-cyan-400/25">
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8 sm:py-5">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
              <MessageCircle aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{si(copy.eyebrow)}</span>
            </span>
            <h2
              ref={titleRef}
              id="enquiry-title"
              tabIndex={-1}
              className={`${isSi ? 'font-display-si' : 'font-display-en'} mt-1 text-2xl leading-heading font-extrabold text-white outline-none`}
            >
              {si(copy.title)}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={copy.close}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-slate-900/80 text-slate-300 outline-none transition-colors hover:border-cyan-300/50 hover:text-white focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        {sentUrl ? (
          <div className="overflow-y-auto px-5 py-8 text-center sm:px-8 sm:py-10">
            <CheckCircle2 aria-hidden="true" className="mx-auto h-12 w-12 text-emerald-400" />
            <h3 ref={sentRef} tabIndex={-1} className="mt-4 text-xl font-bold text-white outline-none">
              {si(copy.sent.title)}
            </h3>
            <p
              id="enquiry-intro"
              style={{ textWrap: 'pretty' }}
              className="mx-auto mt-2 max-w-md text-base leading-body text-slate-300"
            >
              {si(copy.sent.text)}
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 min-[480px]:flex-row">
              <a
                href={sentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-specular bg-gradient-whatsapp inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold text-white"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span>{si(copy.sent.openAgain)}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSentUrl(null);
                  titleRef.current?.focus();
                }}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-xl border border-white/12 bg-white/8 px-5 text-sm font-semibold text-slate-100 transition-colors hover:bg-white/15"
              >
                {si(copy.sent.edit)}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-8 sm:py-6">
              <p id="enquiry-intro" style={{ textWrap: 'pretty' }} className="text-sm leading-body text-slate-300">
                {si(copy.intro)}
              </p>
              <div className="mt-4 grid grid-cols-1 gap-x-5 gap-y-4 sm:mt-5 sm:grid-cols-2 sm:gap-y-5">
                {copy.fields.map((field, idx) => {
                  const Field = field.options ? ChoiceField : TextField;
                  return (
                    <div key={field.key} className={`min-w-0 ${HALF_WIDTH.has(field.key) ? '' : 'sm:col-span-2'}`}>
                      <Field
                        field={field}
                        id={fieldId(field.key)}
                        value={values[field.key]}
                        error={invalid.includes(field.key) ? field.error : null}
                        onChange={handleChange}
                        enterKeyHint={idx === copy.fields.length - 1 ? 'send' : 'next'}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="shrink-0 border-t border-white/10 px-5 py-3.5 sm:px-8 sm:py-4">
              <button
                type="submit"
                className="btn-specular bg-gradient-whatsapp flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 text-base font-semibold text-white"
              >
                <MessageCircle aria-hidden="true" className="h-5 w-5 shrink-0" />
                <span>{si(copy.submit)}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
