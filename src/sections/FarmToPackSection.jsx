import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SmartImage from '../components/SmartImage';
import { FARM_TO_PACK_STEPS } from '../data/productsData';

gsap.registerPlugin(ScrollTrigger);

/**
 * "Farm to Pack" 6-stage process story:
 * - Desktop (>= 1024px): Pinned GSAP ScrollTrigger story with crossfading images & progress bar.
 * - Mobile / Tablet (< 1024px): Clean horizontal scroll-snap carousel so every stage's
 *   full image, title, subtitle, and description is completely visible with zero clipping.
 */
export default function FarmToPackSection() {
  const triggerRef = useRef(null);
  const progressBarRef = useRef(null);
  const mobileTrackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Desktop-only GSAP ScrollTrigger pinning
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !isDesktop || !triggerRef.current) return;

    const totalSteps = FARM_TO_PACK_STEPS.length;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: 'top top',
        end: () => `+=${window.innerHeight * 3.2}`,
        pin: true,
        scrub: 0.4,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(
            totalSteps - 1,
            Math.floor(self.progress * totalSteps)
          );
          setActiveIndex(idx);
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${Math.max(
              0.08,
              self.progress
            )})`;
          }
        },
      });
    }, triggerRef);

    return () => ctx.revert();
  }, [isDesktop]);

  // Mobile horizontal scroll tracker
  useEffect(() => {
    if (isDesktop) return;
    const el = mobileTrackRef.current;
    if (!el) return;

    const handleScroll = () => {
      const firstCard = el.firstElementChild;
      if (!firstCard) return;
      const cardWidth = firstCard.getBoundingClientRect().width + 16; // gap-4 = 16px
      if (cardWidth > 0) {
        const idx = Math.round(el.scrollLeft / cardWidth);
        setActiveIndex(Math.min(Math.max(idx, 0), FARM_TO_PACK_STEPS.length - 1));
      }
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [isDesktop]);

  const scrollMobileToStep = (idx) => {
    setActiveIndex(idx);
    const el = mobileTrackRef.current;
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

  const current = FARM_TO_PACK_STEPS[activeIndex];
  const progressRatio = (activeIndex + 1) / FARM_TO_PACK_STEPS.length;

  return (
    <section
      id="farm-to-pack"
      ref={triggerRef}
      aria-label="Farm to Pack Process Story"
      className={`relative bg-oat overflow-hidden border-y border-pine/10 ${
        isDesktop
          ? 'min-h-[100svh] flex items-center py-20'
          : 'py-16 sm:py-20'
      }`}
    >
      <div className="max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-8">
        {/* Header + Progress Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 sm:mb-8">
          <div>
            <p className="eyebrow-label text-leaf">Our Process</p>
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-4xl text-pine mt-1">
              From Farm to Pack
            </h2>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-64 lg:w-80">
            <span className="font-mono text-xs font-semibold text-pine tabular-nums">
              {current.step}
            </span>
            <div className="flex-1 h-1.5 rounded-full bg-pine/15 overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-wheat origin-left transition-transform duration-200 will-change-transform"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>
            <span className="font-mono text-xs font-semibold text-pine/60 tabular-nums">
              0{FARM_TO_PACK_STEPS.length}
            </span>
          </div>
        </div>

        {/* MOBILE & TABLET (< 1024px): Horizontal Scroll-Snap Story */}
        {!isDesktop ? (
          <div>
            {/* Quick-jump horizontally scrollable step chips */}
            <div
              role="tablist"
              aria-label="Process stages"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
            >
              {FARM_TO_PACK_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => scrollMobileToStep(idx)}
                    className={`shrink-0 min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border whitespace-nowrap ${
                      isActive
                        ? 'bg-pine text-cream border-pine'
                        : 'bg-cream text-pine/80 border-pine/15'
                    }`}
                  >
                    <span className={isActive ? 'text-wheat mr-1.5' : 'text-leaf mr-1.5'}>
                      {step.step}
                    </span>
                    {step.title}
                  </button>
                );
              })}
            </div>

            {/* Horizontal swipe-snap cards (full details clearly visible) */}
            <div
              ref={mobileTrackRef}
              role="region"
              aria-label="Farm to Pack horizontal stages"
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-pl-4 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
            >
              {FARM_TO_PACK_STEPS.map((step) => (
                <article
                  key={step.step}
                  className="shrink-0 snap-start w-[86%] sm:w-[74%] rounded-2xl bg-cream border border-pine/12 overflow-hidden shadow-card flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-pine overflow-hidden">
                    <SmartImage
                      src={step.image.url}
                      alt={step.image.alt}
                      className="w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/65 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-pine/90 border border-wheat/40 text-[10px] font-semibold uppercase tracking-[0.14em] text-wheat">
                      Stage {step.step} / 06
                    </span>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-serif font-bold text-3xl text-pine/20 leading-none tabular-nums">
                        {step.step}
                      </span>
                      <span className="h-[2px] w-8 bg-wheat rounded-full" />
                    </div>

                    <h3 className="font-serif font-semibold text-xl sm:text-2xl text-pine leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-leaf">
                      {step.subtitle}
                    </p>
                    <p className="mt-3 text-sm text-soil-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Dot indicators */}
            <div
              className="flex items-center justify-center gap-1.5 mt-3"
              aria-label="Stage slide indicators"
            >
              {FARM_TO_PACK_STEPS.map((step, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => scrollMobileToStep(idx)}
                    aria-label={`Go to stage ${step.step}: ${step.title}`}
                    aria-current={active ? 'true' : undefined}
                    className="p-1.5 min-w-[28px] min-h-[28px] flex items-center justify-center"
                  >
                    <span
                      className={`block rounded-full transition-all duration-300 ${
                        active ? 'w-6 h-2 bg-pine' : 'w-2 h-2 bg-pine/25'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* DESKTOP (>= 1024px): Pinned Crossfading Scroll Story */
          <div className="grid grid-cols-12 gap-12 items-center">
            {/* Left: Crossfading Image Frame */}
            <div className="col-span-6 relative">
              <div className="relative aspect-[5/4] rounded-2xl overflow-hidden bg-pine shadow-editorial corner-brackets">
                {FARM_TO_PACK_STEPS.map((step, idx) => (
                  <div
                    key={step.step}
                    aria-hidden={idx !== activeIndex}
                    className={`absolute inset-0 transition-all duration-700 ease-out will-change-transform ${
                      idx === activeIndex
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-105 z-0 pointer-events-none'
                    }`}
                  >
                    <SmartImage
                      src={step.image.url}
                      alt={step.image.alt}
                      className="w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/65 via-transparent to-transparent" />
                  </div>
                ))}

                {/* Floating Step Pill on Image */}
                <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between text-cream">
                  <span className="px-3 py-1 rounded-full bg-pine/85 backdrop-blur-sm border border-wheat/40 text-[11px] font-semibold uppercase tracking-[0.14em] text-wheat">
                    Stage {current.step} / 06
                  </span>
                  <span className="text-xs font-medium text-cream/90">
                    {current.title}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Big Step Number + Active Copy + Stepper Pills */}
            <div className="col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline gap-4">
                  <span className="font-serif font-bold text-8xl text-pine/15 leading-none select-none tabular-nums">
                    {current.step}
                  </span>
                  <span className="h-[2px] w-12 bg-wheat rounded-full" />
                </div>

                <h3 className="font-serif font-semibold text-4xl text-pine mt-2">
                  {current.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold uppercase tracking-[0.12em] text-leaf">
                  {current.subtitle}
                </p>
                <p className="mt-4 text-[17px] text-soil-muted leading-relaxed max-w-xl">
                  {current.description}
                </p>
              </div>

              {/* Interactive Step Indicators */}
              <div className="mt-8 pt-5 border-t border-pine/15 grid grid-cols-6 gap-2">
                {FARM_TO_PACK_STEPS.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={step.step}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`min-h-[44px] px-2 py-2 rounded-xl text-left transition-all border ${
                        isActive
                          ? 'bg-pine text-cream border-pine shadow-sm'
                          : 'bg-cream/70 text-pine/75 border-pine/10 hover:border-pine/30'
                      }`}
                    >
                      <span
                        className={`block font-mono text-[10px] font-bold ${
                          isActive ? 'text-wheat' : 'text-leaf'
                        }`}
                      >
                        {step.step}
                      </span>
                      <span className="block text-[11px] font-semibold truncate mt-0.5">
                        {step.title.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
