import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import MobileCarousel from '../components/MobileCarousel';
import { SITE_CONFIG } from '../data/siteConfig';

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const duration = 1400;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export default function StatsBandSection() {
  return (
    <section
      aria-label="Company Highlights"
      className="relative bg-pine text-cream py-14 sm:py-20 border-y border-wheat/20 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
          <p className="eyebrow-label text-wheat">At a Glance</p>
          <p className="text-xs text-cream/65">
            Editable placeholder metrics — update in <code className="text-wheat-soft">siteConfig.js</code>
          </p>
        </div>

        <MobileCarousel
          ariaLabel="Key Metrics"
          desktopGridClass="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6"
          cardWidthClass="w-[78%] sm:w-[58%]"
          darkDots
        >
          {SITE_CONFIG.stats.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl border border-cream/12 bg-pine-light/35 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div className="font-serif font-semibold text-4xl sm:text-5xl text-wheat tracking-tight">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-3">
                <p className="text-base font-medium text-cream">{stat.label}</p>
                <span className="inline-block mt-1 text-[10px] uppercase tracking-[0.16em] text-cream/55">
                  {stat.note}
                </span>
              </div>
            </div>
          ))}
        </MobileCarousel>
      </div>
    </section>
  );
}
