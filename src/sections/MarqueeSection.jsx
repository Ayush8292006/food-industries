import React from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

/**
 * Slow infinite horizontal marquee of food manufacturing categories.
 */
export default function MarqueeSection() {
  const items = SITE_CONFIG.marqueeItems;

  return (
    <section
      aria-label="Product Categories Overview"
      className="relative bg-pine border-y border-wheat/20 py-4 sm:py-5 overflow-hidden select-none"
    >
      <div className="animate-marquee items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {items.map((item) => (
              <div
                key={`${dup}-${item}`}
                className="flex items-center shrink-0 px-5 sm:px-7"
              >
                <span className="font-serif text-base sm:text-lg tracking-wide text-cream/95 whitespace-nowrap">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="ml-10 sm:ml-14 w-1.5 h-1.5 rounded-full bg-wheat"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
