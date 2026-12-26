import React, { useEffect, useRef, useState } from 'react';
import { useAnimate, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, ChevronRight, RefreshCw, Sigma } from 'lucide-react';

const randomInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));

/** An easy one-step sum, never the same as the previous one. */
function makeQuestion(previous) {
  let question;
  do {
    const kind = ['add', 'add', 'sub', 'mul'][randomInt(0, 3)];
    if (kind === 'add') {
      const a = randomInt(2, 9);
      const b = randomInt(2, 9);
      question = { text: `${a} + ${b}`, answer: a + b };
    } else if (kind === 'sub') {
      const a = randomInt(8, 15);
      const b = randomInt(2, 7);
      question = { text: `${a} − ${b}`, answer: a - b };
    } else {
      const a = randomInt(2, 5);
      const b = randomInt(2, 5);
      question = { text: `${a} × ${b}`, answer: a * b };
    }
  } while (previous && question.text === previous.text);
  return question;
}

/**
 * The question in the welcome dialog, on every visit: a fill-in-the-blank sum.
 * The answer box is the blank in the equation; a correct answer calls onSolved,
 * the small button in the corner calls onSkip.
 */
export default function MathCheck({ copy, isSi, onBack, onSolved, onSkip }) {
  const [question, setQuestion] = useState(() => makeQuestion(null));
  const [value, setValue] = useState('');
  const [status, setStatus] = useState('idle'); // idle | empty | wrong | right
  const inputRef = useRef(null);
  const [scope, animate] = useAnimate();
  const reduceMotion = useReducedMotion();
  const onSolvedRef = useRef(onSolved);
  onSolvedRef.current = onSolved;

  // A pause on the correct-answer line (long enough to read) before entering the site. Keyed on status only
  // (callback kept in a ref), so parent re-renders can't restart or repeat it.
  useEffect(() => {
    if (status !== 'right') return undefined;
    const timer = setTimeout(() => onSolvedRef.current(), reduceMotion ? 900 : 1100);
    return () => clearTimeout(timer);
  }, [status, reduceMotion]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (status === 'right') return;
    const answer = value.replace(/\s+/g, '');
    if (!answer) {
      setStatus('empty');
      inputRef.current?.focus();
      return;
    }
    if (/^-?\d+$/.test(answer) && Number(answer) === question.answer) {
      setStatus('right');
      return;
    }
    setStatus('wrong');
    setValue('');
    inputRef.current?.focus();
    if (!reduceMotion && scope.current) {
      animate(scope.current, { x: [0, -10, 10, -6, 6, 0] }, { duration: 0.4 });
    }
  };

  const handleNewQuestion = () => {
    setQuestion((prev) => makeQuestion(prev));
    setValue('');
    setStatus('idle');
    inputRef.current?.focus();
  };

  const isRight = status === 'right';
  const isWrong = status === 'wrong';
  // Empty box: ripple and glow say "type here". Typed: the submit arrow nudges.
  const awaiting = !value && !isRight;
  const ready = Boolean(value) && !isRight;

  return (
    <div className="relative z-10 flex flex-col items-center text-center">
      {/* Where the label is too wide to share its line with Skip (Sinhala on
          phones, English on the narrowest ones), it sits below it */}
      <div
        className={`inline-flex short:hidden items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-medium text-amber-200 ${
          isSi ? 'max-sm:mt-8' : 'max-[22rem]:mt-8'
        }`}
      >
        <Sigma aria-hidden="true" className="w-3.5 h-3.5 text-amber-300" />
        <span>{copy.eyebrow}</span>
      </div>

      <h1
        id="lang-gate-heading"
        className={`mt-4 short:mt-0 text-2xl sm:text-3xl short:text-2xl text-slate-50 leading-heading ${
          isSi ? 'astro-display font-bold' : 'font-display-en font-extrabold'
        }`}
      >
        {copy.title}
      </h1>
      <p id="math-check-prompt" className="mt-2 short:mt-0.5 text-sm text-slate-400 leading-body">
        {copy.prompt}
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 short:mt-3 flex w-full flex-col items-center">
        <div
          ref={scope}
          className="flex items-center justify-center gap-3 sm:gap-4 font-math text-4xl sm:text-5xl text-white"
        >
          <span aria-hidden="true" className="whitespace-nowrap">
            {question.text} =
          </span>
          <div
            className="relative"
            style={{ '--answer-rgb': isWrong ? '251 113 133' : '34 211 238' }}
          >
            {awaiting && (
              <>
                <span aria-hidden="true" className="answer-glow pointer-events-none absolute inset-0 rounded-2xl" />
                <span
                  aria-hidden="true"
                  className="answer-ping pointer-events-none absolute inset-0 rounded-2xl border-2"
                />
                <span
                  aria-hidden="true"
                  className="answer-ping answer-ping-late pointer-events-none absolute inset-0 rounded-2xl border-2"
                />
              </>
            )}
            <input
              ref={inputRef}
              autoFocus
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
              enterKeyHint="go"
              maxLength={3}
              value={value}
              readOnly={isRight}
              onChange={(e) => {
                setValue(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              aria-label={`${question.text} =`}
              aria-describedby="math-check-prompt math-check-feedback"
              aria-invalid={isWrong || undefined}
              placeholder="?"
              className={`relative h-16 w-24 sm:h-20 sm:w-28 short:h-14 rounded-2xl border-2 bg-slate-950/60 text-center font-math text-4xl sm:text-5xl caret-cyan-300 outline-none transition-colors placeholder:text-slate-600 focus-visible:ring-4 ${
                isRight
                  ? 'border-emerald-400 text-emerald-300 ring-emerald-400/25'
                  : isWrong
                    ? 'border-rose-400/80 text-rose-200 ring-rose-400/25'
                    : 'border-dashed border-cyan-400/50 text-cyan-200 focus:border-solid focus:border-cyan-300 ring-cyan-400/25'
              }`}
            />
            {isRight && (
              <span
                aria-hidden="true"
                className="absolute -right-2 -top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg"
              >
                <Check className="h-4 w-4 stroke-[3]" />
              </span>
            )}
          </div>
        </div>

        <p
          id="math-check-feedback"
          role="status"
          aria-live="polite"
          className={`mt-3 short:mt-1 min-h-7 text-sm font-medium ${
            isRight ? 'text-emerald-300' : isWrong ? 'text-rose-300' : 'text-slate-400'
          }`}
        >
          {isRight && copy.right}
          {isWrong && copy.wrong}
          {status === 'empty' && copy.empty}
        </p>

        <button
          type="submit"
          disabled={isRight}
          className="btn-specular bg-gradient-quantum mt-3 short:mt-1 inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-8 text-base font-semibold text-white disabled:opacity-80"
        >
          <span>{copy.submit}</span>
          <ArrowRight
            aria-hidden="true"
            className={`h-4 w-4 stroke-[2.4] ${ready ? 'answer-ready-arrow' : ''}`}
          />
        </button>
      </form>

      <div className="mt-4 short:mt-1 flex flex-wrap items-center justify-center gap-x-6 text-sm">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center gap-1.5 text-slate-400 hover:text-slate-200 transition-colors"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          <span>{copy.back}</span>
        </button>
        <button
          type="button"
          onClick={handleNewQuestion}
          disabled={isRight}
          className="inline-flex min-h-11 items-center gap-1.5 text-cyan-300 hover:text-cyan-200 transition-colors disabled:opacity-50"
        >
          <RefreshCw aria-hidden="true" className="h-4 w-4" />
          <span>{copy.newQuestion}</span>
        </button>
      </div>

      {/* In the top corner, but last in the markup: the dialog focuses its
          first control when it opens, and that should be the answer box */}
      <button
        type="button"
        onClick={onSkip}
        disabled={isRight}
        className="group absolute -right-2 -top-2 short:-top-1 inline-flex min-h-11 items-center gap-0.5 rounded-xl px-2 text-sm text-slate-400 outline-none transition-colors hover:text-slate-200 focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:opacity-50 sm:-right-4 sm:-top-4"
      >
        <span>{copy.skip}</span>
        <ChevronRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </div>
  );
}
