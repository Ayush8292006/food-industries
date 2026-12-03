import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ShieldCheck, FlaskConical, Truck } from 'lucide-react';
import { IMAGES } from '../data/images';
import { SITE_CONFIG } from '../data/siteConfig';

const CHIP_ICONS = [ShieldCheck, FlaskConical, Truck];

export default function HeroSection({ introDone, onOpenQuote }) {
  const prefersReduced = useReducedMotion();

  const scrollToProducts = () => {
    const el = document.querySelector('#products');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative hero-viewport flex items-end lg:items-center overflow-hidden bg-pine-deep text-cream pt-24 pb-12 sm:pt-28 sm:pb-16 lg:py-28"
    >
      {/* Background harvest image with slow zoom 1.15 -> 1 */}
      <motion.div
        className="absolute inset-0 z-0 will-change-transform"
        initial={prefersReduced ? { scale: 1 } : { scale: 1.15 }}
        animate={introDone ? { scale: 1 } : { scale: 1.15 }}
        transition={{ duration: prefersReduced ? 0.01 : 2.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={IMAGES.hero.url}
          alt={IMAGES.hero.alt}
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
        {/* Warm editorial Forest Pine scrim for effortless legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-pine-deep/95 via-pine/80 to-pine-deep/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-pine-deep/90 via-transparent to-pine-deep/40"
        />
      </motion.div>

      {/* Main content container */}
      <div className="relative z-10 max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-wheat/40 bg-pine-deep/55 backdrop-blur-sm mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-wheat" aria-hidden="true" />
            <span className="eyebrow-label text-wheat text-[10px] sm:text-[11px]">
              {SITE_CONFIG.hero.eyebrow}
            </span>
          </motion.div>

          {/* Masked line-by-line Headline */}
          <h1 className="font-serif font-semibold heading-hero text-cream">
            {SITE_CONFIG.hero.headlineLines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block will-change-transform ${
                    i === 2 ? 'text-wheat italic font-medium' : ''
                  }`}
                  initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '108%', opacity: 0 }}
                  animate={introDone ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                  transition={{
                    duration: prefersReduced ? 0.01 : 0.78,
                    delay: prefersReduced ? 0 : 0.18 + i * 0.11,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Subtext */}
          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-lg text-cream/85 max-w-xl leading-relaxed"
          >
            {SITE_CONFIG.hero.subtext}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.65, delay: 0.56 }}
            className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={scrollToProducts}
              className="min-h-[48px] px-6 sm:px-7 py-3 rounded-full bg-wheat text-pine font-semibold text-sm sm:text-[15px] inline-flex items-center gap-2 hover:bg-wheat-soft transition-colors shadow-lg touch-press"
            >
              {SITE_CONFIG.hero.primaryCta}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenQuote({ enquiryType: 'Bulk / Institutional Order' })}
              className="min-h-[48px] px-6 sm:px-7 py-3 rounded-full border border-cream/35 bg-pine-deep/45 backdrop-blur-sm text-cream font-medium text-sm sm:text-[15px] inline-flex items-center gap-2 hover:border-wheat hover:text-wheat transition-colors touch-press"
            >
              {SITE_CONFIG.hero.secondaryCta}
            </button>
          </motion.div>

          {/* Trust Chips (2-col on tiny phones, 3-col on sm+) */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.68 }}
            className="mt-9 sm:mt-12 grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4 max-w-2xl"
          >
            {SITE_CONFIG.hero.trustChips.map((chip, idx) => {
              const Icon = CHIP_ICONS[idx % CHIP_ICONS.length];
              return (
                <div
                  key={chip.label}
                  className={`flex items-start gap-2.5 rounded-xl border border-cream/15 bg-pine-deep/55 backdrop-blur-md px-3.5 py-3 ${
                    idx === 2 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-wheat/15 border border-wheat/30 flex items-center justify-center shrink-0 text-wheat">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-[13px] font-semibold text-cream leading-tight">
                      {chip.label}
                    </p>
                    <p className="text-[11px] text-cream/65 mt-0.5 leading-snug">
                      {chip.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Subtle scroll indicator on desktop — positioned left of floating WhatsApp */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        className="hidden lg:flex absolute bottom-8 right-44 z-10 items-center gap-3 text-cream/70"
      >
        <span className="eyebrow-label text-[10px]">Scroll to explore</span>
        <span className="w-10 h-[1px] bg-wheat/60" />
      </motion.div>
    </section>
  );
}
