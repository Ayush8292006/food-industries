import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import RevealHeading from '../components/RevealHeading';
import SmartImage from '../components/SmartImage';
import { CornerWheatArt } from '../components/BotanicalDecor';
import { IMAGES } from '../data/images';

gsap.registerPlugin(ScrollTrigger);

const MISSION_POINTS = [
  'Direct agricultural procurement from dependable growing regions',
  'Controlled, hygienic processing with minimal manual handling',
  'Reliable retail and bulk supply built for long-term trade partners',
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const primaryImgRef = useRef(null);
  const secondaryImgRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 1024;
    if (prefersReduced || !isDesktop) return;

    const ctx = gsap.context(() => {
      if (primaryImgRef.current) {
        gsap.fromTo(
          primaryImgRef.current,
          { y: 24 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }
      if (secondaryImgRef.current) {
        gsap.fromTo(
          secondaryImgRef.current,
          { y: -18 },
          {
            y: 26,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-cream py-16 sm:py-24 lg:py-28 overflow-hidden"
    >
      {/* Subtle 6% wheat illustration in corner */}
      <CornerWheatArt
        className="absolute -top-8 -right-8 w-56 h-56 sm:w-72 sm:h-72 text-pine"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6">
            <p className="eyebrow-label text-leaf mb-3">About DAN Agro</p>
            <RevealHeading
              as="h2"
              lines={['Rooted in Agriculture.', 'Built for Modern Supply.']}
              className="font-serif font-semibold heading-section text-pine"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-5 text-base sm:text-[17px] text-soil-muted leading-relaxed"
            >
              DAN Agro Food Industries bridges the gap between honest farm harvests and
              dependable everyday nutrition. We process, grade, and package essential food
              products under disciplined manufacturing standards so distributors, retailers,
              institutional kitchens, and households receive the same dependable quality in
              every single pack.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="mt-4 text-sm sm:text-base text-soil-muted/90 leading-relaxed"
            >
              Our mission is straightforward: respect the raw crop, uphold strict food
              safety at every processing step, and deliver clean, fairly priced packaged
              foods at scale.
            </motion.p>

            {/* Mission checklist */}
            <motion.ul
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-7 space-y-3"
            >
              {MISSION_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-leaf/15 text-leaf flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm sm:text-[15px] text-soil font-medium leading-snug">
                    {point}
                  </span>
                </li>
              ))}
            </motion.ul>

            {/* Editorial hairline callout */}
            <div className="mt-8 pt-6 border-t border-pine/12 flex items-center gap-4">
              <div className="w-1 h-10 bg-wheat rounded-full shrink-0" />
              <p className="font-serif italic text-base sm:text-lg text-pine">
                &ldquo;From Farm to Table, Done Right.&rdquo;
              </p>
            </div>
          </div>

          {/* Parallax Image Collage with Wheat-Gold Corner Brackets */}
          <div className="lg:col-span-6">
            <div className="relative grid grid-cols-12 gap-3 sm:gap-4 items-center">
              {/* Main tall image */}
              <motion.div
                ref={primaryImgRef}
                initial={{ opacity: 0, clipPath: 'inset(8% 0% 8% 0%)' }}
                whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="col-span-7 corner-brackets"
              >
                <SmartImage
                  src={IMAGES.aboutHarvest.url}
                  alt={IMAGES.aboutHarvest.alt}
                  className="rounded-xl shadow-editorial aspect-[4/5]"
                />
              </motion.div>

              {/* Stacked right column */}
              <div ref={secondaryImgRef} className="col-span-5 flex flex-col gap-3 sm:gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, delay: 0.15 }}
                >
                  <SmartImage
                    src={IMAGES.aboutGrains.url}
                    alt={IMAGES.aboutGrains.alt}
                    className="rounded-xl shadow-card aspect-square"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, delay: 0.25 }}
                  className="relative"
                >
                  <SmartImage
                    src={IMAGES.aboutTable.url}
                    alt={IMAGES.aboutTable.alt}
                    className="rounded-xl shadow-card aspect-[4/3]"
                  />
                  {/* Small gold editorial caption tag */}
                  <div className="mt-2.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-pine/75">
                    <span>Farm to Kitchen</span>
                    <span className="text-wheat-dark">Traceable Lots</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
