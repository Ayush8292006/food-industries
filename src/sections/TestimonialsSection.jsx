import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import RevealHeading from '../components/RevealHeading';
import { TESTIMONIALS } from '../data/productsData';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || prefersReduced) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [paused]);

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[index];

  return (
    <section
      aria-label="Partner Testimonials"
      className="relative bg-oat py-16 sm:py-24 overflow-hidden border-y border-pine/10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow-label text-leaf mb-2">Trade Voices</p>
            <RevealHeading
              as="h2"
              lines={['Trusted Across Retail', '& Institutional Supply']}
              className="font-serif font-semibold heading-section text-pine"
            />
          </div>

          {/* Desktop/Mobile Prev-Next Arrows */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="min-h-[44px] min-w-[44px] rounded-full border border-pine/20 bg-cream text-pine flex items-center justify-center hover:bg-wheat hover:border-wheat transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="min-h-[44px] min-w-[44px] rounded-full border border-pine/20 bg-cream text-pine flex items-center justify-center hover:bg-wheat hover:border-wheat transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auto-sliding Editorial Card */}
        <div className="relative rounded-3xl bg-cream border border-pine/12 p-6 sm:p-10 lg:p-12 shadow-card min-h-[260px] flex flex-col justify-between">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="w-11 h-11 rounded-full bg-wheat/20 text-wheat-dark flex items-center justify-center">
              <Quote className="w-5 h-5" />
            </div>
            <span className="px-3 py-1 rounded-full bg-oat text-[10px] font-semibold uppercase tracking-[0.14em] text-soil-muted">
              {current.placeholderNote}
            </span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="font-serif text-xl sm:text-2xl lg:text-[28px] leading-snug text-pine">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-6 pt-5 border-t border-pine/10 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-sm sm:text-base text-pine">
                    {current.role}
                  </p>
                  <p className="text-xs sm:text-sm text-soil-muted">{current.location}</p>
                </div>
                <span className="font-mono text-xs text-pine/55">
                  0{index + 1} / 0{TESTIMONIALS.length}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot Indicators */}
        <div className="mt-5 flex items-center justify-center gap-1.5">
          {TESTIMONIALS.map((item, idx) => {
            const active = idx === index;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`View testimonial ${idx + 1}`}
                aria-current={active ? 'true' : undefined}
                className="p-2 min-w-[32px] min-h-[32px] flex items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    active ? 'w-7 h-2 bg-pine' : 'w-2 h-2 bg-pine/25'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
