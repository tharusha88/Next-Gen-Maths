import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * Measured-height progressive disclosure ("See More / See Less").
 * Collapsed text is `inert`, so screen readers and Tab skip what is hidden.
 */
export default function ExpandableContent({
  preview,
  extra,
  moreLabel = 'See More',
  lessLabel = 'See Less',
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const innerRef = useRef(null);
  const [measuredHeight, setMeasuredHeight] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const regionId = useId();

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setMeasuredHeight(entry.contentRect.height);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [extra]);

  return (
    <div className={className}>
      <div>{preview}</div>

      {extra && (
        <>
          <motion.div
            id={regionId}
            inert={open ? undefined : ''}
            initial={false}
            animate={{ height: open ? measuredHeight : 0, opacity: open ? 1 : 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', duration: 0.4, bounce: 0 }}
            className="overflow-hidden"
          >
            <div ref={innerRef} className="pt-5">
              {extra}
            </div>
          </motion.div>

          <div className="pt-6">
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-controls={regionId}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 text-sm font-semibold text-cyan-200 hover:bg-cyan-400/20 hover:border-cyan-300/50 transition-colors cursor-pointer motion-safe:active:scale-[0.96]"
            >
              <span>{open ? lessLabel : moreLabel}</span>
              <ChevronDown
                aria-hidden="true"
                className={`w-4 h-4 text-cyan-300 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
