import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IMAGES } from '../data/images';
import { SITE_CONFIG } from '../data/siteConfig';

const SESSION_KEY = 'dan_agro_intro_seen_v1';

// Grain heads along the wheat stalk (bottom to top)
const GRAIN_HEADS = [
  { id: 1, d: 'M60 122 C44 118 35 107 36 96 C50 98 58 108 60 122Z', scatterX: -48, scatterY: -110, rot: -35 },
  { id: 2, d: 'M60 122 C76 118 85 107 84 96 C70 98 62 108 60 122Z', scatterX: 54, scatterY: -102, rot: 38 },
  { id: 3, d: 'M60 98 C42 94 33 82 34 70 C49 72 58 83 60 98Z', scatterX: -62, scatterY: -135, rot: -48 },
  { id: 4, d: 'M60 98 C78 94 87 82 86 70 C71 72 62 83 60 98Z', scatterX: 60, scatterY: -128, rot: 45 },
  { id: 5, d: 'M60 74 C44 70 36 59 37 47 C50 50 58 60 60 74Z', scatterX: -42, scatterY: -150, rot: -28 },
  { id: 6, d: 'M60 74 C76 70 84 59 83 47 C70 50 62 60 60 74Z', scatterX: 46, scatterY: -148, rot: 32 },
  { id: 7, d: 'M60 50 C47 47 41 38 42 28 C53 31 59 39 60 50Z', scatterX: -28, scatterY: -165, rot: -22 },
  { id: 8, d: 'M60 50 C73 47 79 38 78 28 C67 31 61 39 60 50Z', scatterX: 30, scatterY: -162, rot: 25 },
  { id: 9, d: 'M60 10 C67 18 67 29 60 36 C53 29 53 18 60 10Z', scatterX: 6, scatterY: -180, rot: 14 },
];

const WORDMARK_LETTERS = SITE_CONFIG.brand.name.split('');

export default function OpeningPreloader({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) !== 'true';
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('draw'); // 'draw' | 'reveal' | 'scatter' | 'wipe'
  const completedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage failures
    }
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  // If already seen in this session, signal ready immediately
  useEffect(() => {
    if (!visible) {
      onComplete?.();
    }
  }, [visible, onComplete]);

  useEffect(() => {
    if (!visible) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Lock scroll while preloader is active
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    // Preload hero image & fonts in background
    const img = new Image();
    img.src = IMAGES.hero.url;
    if (document.fonts?.ready) {
      document.fonts.ready.catch(() => {});
    }

    if (prefersReduced) {
      setProgress(100);
      const t = setTimeout(() => finishIntro(), 450);
      return () => {
        clearTimeout(t);
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
      };
    }

    // Smooth 0-100% progress counter (~1.7s)
    const start = performance.now();
    const counterDuration = 1750;
    let rafId;
    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / counterDuration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    // Stage orchestration (total ~3.6 seconds)
    const tReveal = setTimeout(() => setStage('reveal'), 1150);
    const tScatter = setTimeout(() => setStage('scatter'), 2550);
    const tWipe = setTimeout(() => setStage('wipe'), 2950);
    const tDone = setTimeout(() => finishIntro(), 3750);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(tReveal);
      clearTimeout(tScatter);
      clearTimeout(tWipe);
      clearTimeout(tDone);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [visible, finishIntro]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="DAN Agro Food Industries opening introduction"
          className="fixed inset-0 z-[100] bg-pine text-cream flex flex-col items-center justify-center overflow-hidden px-6"
          initial={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
          animate={
            stage === 'wipe'
              ? {
                  clipPath: 'ellipse(135% 0% at 50% 0%)',
                  opacity: 0.98,
                }
              : {
                  clipPath: 'ellipse(150% 150% at 50% 50%)',
                  opacity: 1,
                }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Subtle top-right Skip button (>= 44px tap target) */}
          <button
            type="button"
            onClick={finishIntro}
            className="absolute top-5 right-5 sm:top-7 sm:right-8 z-20 min-h-[44px] min-w-[44px] px-4 py-2 rounded-full border border-cream/25 bg-pine-deep/40 text-cream/85 hover:text-wheat hover:border-wheat/60 text-xs font-medium uppercase tracking-[0.18em] transition-colors"
          >
            Skip
          </button>

          {/* Center composition: Wheat stalk + Wordmark */}
          <div className="relative flex flex-col items-center justify-center max-w-xl w-full">
            {/* Golden Wheat Stalk SVG */}
            <div className="relative w-28 h-40 sm:w-32 sm:h-44 mb-4">
              <svg
                viewBox="0 0 120 175"
                fill="none"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {/* Stem draws from bottom (168) to top (26) */}
                <motion.path
                  d="M60 168 L60 28"
                  stroke="#E3A82B"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{
                    pathLength: 1,
                    opacity: stage === 'scatter' || stage === 'wipe' ? 0.25 : 1,
                  }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Grain heads appear sequentially, then scatter upward like seeds in the wind */}
                {GRAIN_HEADS.map((grain, i) => (
                  <motion.path
                    key={grain.id}
                    d={grain.d}
                    stroke="#E3A82B"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                    fill="#E3A82B"
                    initial={{ scale: 0, opacity: 0, fillOpacity: 0 }}
                    animate={
                      stage === 'scatter' || stage === 'wipe'
                        ? {
                            x: grain.scatterX,
                            y: grain.scatterY,
                            rotate: grain.rot,
                            scale: 0.65,
                            opacity: 0,
                            fillOpacity: 0.85,
                          }
                        : {
                            x: 0,
                            y: 0,
                            rotate: 0,
                            scale: 1,
                            opacity: 1,
                            fillOpacity: 0.16,
                          }
                    }
                    style={{ transformOrigin: '60px 90px' }}
                    transition={
                      stage === 'scatter' || stage === 'wipe'
                        ? {
                            duration: 0.72,
                            delay: i * 0.03,
                            ease: [0.22, 1, 0.36, 1],
                          }
                        : {
                            duration: 0.35,
                            delay: 0.18 + i * 0.085,
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                  />
                ))}
              </svg>
            </div>

            {/* Wordmark "DAN AGRO" letter-by-letter reveal */}
            <div className="overflow-hidden">
              <div className="flex items-center justify-center font-serif font-semibold text-3xl sm:text-5xl tracking-[0.14em] text-cream">
                {WORDMARK_LETTERS.map((char, idx) => (
                  <motion.span
                    key={idx}
                    className={char === ' ' ? 'w-3 sm:w-4 inline-block' : 'inline-block'}
                    initial={{ y: '110%', opacity: 0 }}
                    animate={
                      stage === 'reveal' || stage === 'scatter' || stage === 'wipe'
                        ? { y: '0%', opacity: 1 }
                        : { y: '110%', opacity: 0 }
                    }
                    transition={{
                      duration: 0.48,
                      delay: idx * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* FOOD INDUSTRIES small caps */}
            <motion.p
              className="mt-2 font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-wheat"
              initial={{ opacity: 0, y: 10 }}
              animate={
                stage === 'reveal' || stage === 'scatter' || stage === 'wipe'
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 10 }
              }
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              {SITE_CONFIG.brand.subName}
            </motion.p>

            {/* Gold hairline drawing beneath */}
            <motion.div
              className="mt-4 h-[1.5px] bg-wheat origin-center"
              initial={{ width: 0, opacity: 0 }}
              animate={
                stage === 'reveal' || stage === 'scatter' || stage === 'wipe'
                  ? { width: 160, opacity: 1 }
                  : { width: 0, opacity: 0 }
              }
              transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Tagline */}
            <motion.p
              className="mt-4 font-serif italic text-base sm:text-lg text-cream/85 text-center"
              initial={{ opacity: 0, y: 8 }}
              animate={
                stage === 'reveal' || stage === 'scatter' || stage === 'wipe'
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 8 }
              }
              transition={{ duration: 0.5, delay: 0.55 }}
            >
              {SITE_CONFIG.brand.tagline}
            </motion.p>
          </div>

          {/* Bottom-right 0–100% progress counter */}
          <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-10 flex items-baseline gap-2 font-mono text-wheat">
            <span className="text-[11px] uppercase tracking-[0.2em] text-cream/60 font-sans">
              Harvesting
            </span>
            <span className="text-xl sm:text-2xl font-semibold tabular-nums">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
