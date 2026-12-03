import React from 'react';
import { motion } from 'framer-motion';
import { Cog, ShieldCheck, Warehouse, PackageCheck } from 'lucide-react';
import RevealHeading from '../components/RevealHeading';
import SmartImage from '../components/SmartImage';
import MobileCarousel from '../components/MobileCarousel';
import { CornerWheatArt } from '../components/BotanicalDecor';
import { MANUFACTURING_TILES, MANUFACTURING_GALLERY } from '../data/productsData';

const ICON_MAP = {
  Cog,
  ShieldCheck,
  Warehouse,
  PackageCheck,
};

export default function ManufacturingSection() {
  return (
    <section
      id="manufacturing"
      className="relative bg-pine text-cream py-16 sm:py-24 lg:py-28 overflow-hidden"
    >
      <CornerWheatArt
        className="absolute -top-10 -right-10 w-64 h-64 text-wheat"
        color="#E3A82B"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow-label text-wheat mb-2.5">
              Manufacturing &amp; Infrastructure
            </p>
            <RevealHeading
              as="h2"
              lines={['Modern Food Processing,', 'Engineered for Hygiene']}
              className="font-serif font-semibold heading-section text-cream"
            />
          </div>
          <p className="text-sm sm:text-[15px] text-cream/80 max-w-md leading-relaxed">
            Our facility integrates clean raw-material intake, stainless-steel
            processing, and automated packaging lines designed for dependable commercial
            scale.
          </p>
        </div>

        {/* Plant Image Gallery — Swipe carousel on mobile, 3-col on desktop */}
        <MobileCarousel
          ariaLabel="Manufacturing Plant Gallery"
          desktopGridClass="md:grid md:grid-cols-3 md:gap-5"
          cardWidthClass="w-[85%] sm:w-[70%]"
          darkDots
          className="mb-10 sm:mb-12"
        >
          {MANUFACTURING_GALLERY.map((item, idx) => (
            <motion.figure
              key={item.caption}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="group relative rounded-2xl overflow-hidden border border-cream/12 bg-pine-deep"
            >
              <SmartImage
                src={item.image.url}
                alt={item.image.alt}
                className="aspect-[16/11]"
                imgClassName="md:group-hover:scale-105 transition-transform duration-700"
              />
              <figcaption className="p-4 bg-pine-deep/90 text-xs sm:text-[13px] text-cream/85 font-medium border-t border-cream/10">
                {item.caption}
              </figcaption>
            </motion.figure>
          ))}
        </MobileCarousel>

        {/* 4 Infrastructure Feature Tiles — Swipe carousel on mobile, 2x2 / 4-col on tablet/desktop */}
        <MobileCarousel
          ariaLabel="Infrastructure Capabilities"
          desktopGridClass="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-5"
          cardWidthClass="w-[82%] sm:w-[66%]"
          darkDots
        >
          {MANUFACTURING_TILES.map((tile, idx) => {
            const Icon = ICON_MAP[tile.icon] || Cog;
            return (
              <motion.div
                key={tile.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                className="h-full rounded-2xl border border-cream/14 bg-pine-light/40 p-5 sm:p-6 flex flex-col justify-between hover:border-wheat/50 transition-colors"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-wheat/15 border border-wheat/35 text-wheat flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-cream">
                    {tile.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-cream/75 leading-relaxed">
                    {tile.description}
                  </p>
                </div>
                <div className="mt-5 h-[1px] w-10 bg-wheat/50" />
              </motion.div>
            );
          })}
        </MobileCarousel>
      </div>
    </section>
  );
}
