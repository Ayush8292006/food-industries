import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Info } from 'lucide-react';
import RevealHeading from '../components/RevealHeading';
import SmartImage from '../components/SmartImage';
import MobileCarousel from '../components/MobileCarousel';
import { CornerLeafArt } from '../components/BotanicalDecor';
import { IMAGES } from '../data/images';
import { QUALITY_STEPS, CERTIFICATION_PLACEHOLDERS } from '../data/productsData';

export default function QualitySection() {
  return (
    <section
      id="quality"
      className="relative bg-cream py-16 sm:py-24 lg:py-28 overflow-hidden"
    >
      <CornerLeafArt className="absolute -bottom-12 -right-8 w-64 h-64 text-pine" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Lab Image */}
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(6% 0% 6% 0%)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 corner-brackets"
          >
            <SmartImage
              src={IMAGES.qualityLab.url}
              alt={IMAGES.qualityLab.alt}
              className="rounded-2xl shadow-editorial aspect-[4/3] lg:aspect-[4/5]"
            />
          </motion.div>

          {/* Right: Quality Copy + 4-Step Protocol */}
          <div className="lg:col-span-7">
            <p className="eyebrow-label text-leaf mb-2.5">Quality &amp; Food Safety</p>
            <RevealHeading
              as="h2"
              lines={['Every Batch Checked.', 'Every Lot Traceable.']}
              className="font-serif font-semibold heading-section text-pine"
            />
            <p className="mt-4 text-sm sm:text-base text-soil-muted leading-relaxed max-w-2xl">
              Consistent food quality does not happen by chance. Our structured four-stage
              verification protocol inspects raw produce at arrival and monitors every
              production lot through final sealed release.
            </p>

            {/* 4-Step Quality List — Swipe carousel on mobile, 2x2 grid on tablet/desktop */}
            <MobileCarousel
              ariaLabel="Quality Assurance Steps"
              desktopGridClass="md:grid md:grid-cols-2 md:gap-4"
              cardWidthClass="w-[84%] sm:w-[68%]"
              className="mt-7"
            >
              {QUALITY_STEPS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.07 }}
                  className="h-full rounded-2xl bg-oat/75 border border-pine/10 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="font-mono text-xs font-bold text-wheat-dark bg-cream px-2.5 py-1 rounded-full border border-wheat/40">
                        STEP {step.number}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-leaf" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-pine">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-soil-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </MobileCarousel>
          </div>
        </div>

        {/* Certifications Placeholder Strip */}
        <div className="mt-12 sm:mt-16 rounded-2xl bg-oat border border-pine/12 p-5 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-md">
              <p className="eyebrow-label text-leaf">Compliance &amp; Standards</p>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-pine mt-1">
                Certifications &amp; Quality Badges
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-soil-muted flex items-start gap-2 leading-relaxed">
                <Info className="w-4 h-4 text-wheat-dark shrink-0 mt-0.5" />
                <span>
                  Demo placeholder slots below. Replace with DAN Agro Food Industries&apos;
                  verified certificates and official registration documents prior to launch.
                </span>
              </p>
            </div>

            {/* 2-col on mobile, 3-col on sm+ */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 flex-1 max-w-2xl">
              {CERTIFICATION_PLACEHOLDERS.map((cert, idx) => (
                <div
                  key={cert.code}
                  className={`rounded-xl bg-cream border border-dashed border-pine/25 p-4 flex flex-col items-center text-center ${
                    idx === 2 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-pine/8 text-pine flex items-center justify-center mb-2">
                    <ShieldCheck className="w-5 h-5 text-leaf" />
                  </div>
                  <span className="font-serif text-lg font-bold tracking-wider text-pine">
                    {cert.code}
                  </span>
                  <span className="text-xs font-medium text-soil mt-0.5">
                    {cert.title}
                  </span>
                  <span className="text-[10px] text-soil-muted/75 mt-1.5 leading-snug">
                    {cert.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
