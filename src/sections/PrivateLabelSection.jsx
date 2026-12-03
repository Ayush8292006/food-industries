import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Package, Layers, Repeat, FileCheck2 } from 'lucide-react';
import RevealHeading from '../components/RevealHeading';
import SmartImage from '../components/SmartImage';
import { IMAGES } from '../data/images';
import { PRIVATE_LABEL_BENEFITS } from '../data/productsData';

const BENEFIT_ICONS = [Package, Layers, Repeat, FileCheck2];

export default function PrivateLabelSection({ onOpenQuote }) {
  return (
    <section
      id="private-label"
      className="relative bg-oat py-16 sm:py-24 lg:py-28 overflow-hidden border-y border-wheat/35"
    >
      {/* Golden wheat architectural accent strip */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-1.5 bg-wheat"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-cream border border-wheat/45 shadow-editorial overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Copy & 2x2 Benefits */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-wheat/20 border border-wheat/50 mb-4">
                  <span className="eyebrow-label text-pine text-[10px]">
                    Private Label &amp; Export
                  </span>
                </div>

                <RevealHeading
                  as="h2"
                  lines={['Your Brand on the Pack.', 'Our Facility Behind It.']}
                  className="font-serif font-semibold heading-section text-pine"
                />

                <p className="mt-4 text-sm sm:text-base text-soil-muted leading-relaxed max-w-2xl">
                  Partner with DAN Agro Food Industries for contract processing, custom
                  retail packaging, and export-ready bulk shipments. We align sourcing,
                  packaging specifications, and dispatch schedules to match your market
                  requirements.
                </p>

                {/* 2-col grid on mobile & desktop (compact, zero endless stacking) */}
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PRIVATE_LABEL_BENEFITS.map((item, idx) => {
                    const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
                    return (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, delay: idx * 0.06 }}
                        className="rounded-2xl bg-oat/75 border border-pine/10 p-4 sm:p-5"
                      >
                        <div className="w-9 h-9 rounded-lg bg-wheat text-pine flex items-center justify-center mb-3">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="font-serif text-base sm:text-lg font-semibold text-pine">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-soil-muted leading-relaxed">
                          {item.description}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote({
                      enquiryType: 'Private Label Manufacturing',
                      defaultMessage:
                        'We are interested in Private Label / Export manufacturing. Please share MOQ details and available pack formats.',
                    })
                  }
                  className="min-h-[48px] px-7 py-3 rounded-full bg-wheat text-pine font-semibold text-sm sm:text-[15px] inline-flex items-center gap-2 hover:bg-wheat-soft transition-colors shadow-sm touch-press"
                >
                  Enquire Now
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs font-medium text-soil-muted">
                  Dedicated B2B &amp; Export Desk response
                </span>
              </div>
            </div>

            {/* Right Image Panel */}
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-pine">
              <SmartImage
                src={IMAGES.privateLabel.url}
                alt={IMAGES.privateLabel.alt}
                className="w-full h-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-pine-deep/85 via-pine/20 to-transparent"
              />
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-pine-deep/85 backdrop-blur-md border border-wheat/35 text-cream">
                <p className="eyebrow-label text-wheat text-[10px]">
                  Domestic &amp; Global Trade
                </p>
                <p className="font-serif text-lg sm:text-xl font-medium mt-1">
                  Retail Pouches • Mono-Cartons • 25kg / 50kg Bulk Sacks
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
