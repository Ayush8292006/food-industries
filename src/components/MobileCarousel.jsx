import React, { useRef, useState, useEffect } from 'react';

/**
 * MobileCarousel:
 * On mobile (< md), renders a horizontal scroll-snap carousel with 85% card width
 * (peeking the next card) + interactive dot indicators.
 * On md+ screens, renders children in the provided desktopGridClass.
 */
export default function MobileCarousel({
  children,
  desktopGridClass = 'md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6',
  cardWidthClass = 'w-[84%] sm:w-[70%]',
  darkDots = false,
  className = '',
  ariaLabel = 'Scrollable cards',
}) {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const items = React.Children.toArray(children);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => {
      const firstChild = el.firstElementChild;
      if (!firstChild) return;
      const itemWidth = firstChild.getBoundingClientRect().width + 16; // gap-4 = 16px
      if (itemWidth > 0) {
        const idx = Math.round(el.scrollLeft / itemWidth);
        setActiveIndex(Math.min(Math.max(idx, 0), items.length - 1));
      }
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [items.length]);

  const scrollToSlide = (idx) => {
    const el = scrollRef.current;
    if (!el) return;
    const child = el.children[idx];
    if (child) {
      child.scrollIntoView({
        behavior: 'smooth',
        inline: 'start',
        block: 'nearest',
      });
    }
  };

  return (
    <div className={className}>
      <div
        ref={scrollRef}
        role="region"
        aria-label={ariaLabel}
        className={`flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-pl-4 pb-2 -mx-4 px-4 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:snap-none ${desktopGridClass}`}
      >
        {items.map((child, idx) => (
          <div
            key={idx}
            className={`shrink-0 snap-start ${cardWidthClass} md:w-auto md:shrink`}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Mobile-only dot indicators */}
      {items.length > 1 && (
        <div
          className="flex items-center justify-center gap-1.5 mt-4 md:hidden"
          aria-label="Slide indicators"
        >
          {items.map((_, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={active ? 'true' : undefined}
                className="p-1.5 min-w-[28px] min-h-[28px] flex items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    active
                      ? darkDots
                        ? 'w-6 h-2 bg-wheat'
                        : 'w-6 h-2 bg-pine'
                      : darkDots
                      ? 'w-2 h-2 bg-cream/30'
                      : 'w-2 h-2 bg-pine/25'
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
