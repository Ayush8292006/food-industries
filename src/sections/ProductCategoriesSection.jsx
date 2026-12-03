import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import RevealHeading from '../components/RevealHeading';
import SmartImage from '../components/SmartImage';
import MobileCarousel from '../components/MobileCarousel';
import { CornerLeafArt } from '../components/BotanicalDecor';
import { PRODUCT_CATEGORIES } from '../data/productsData';

export default function ProductCategoriesSection({ onSelectCategory }) {
  const handleViewProducts = (categoryId) => {
    onSelectCategory?.(categoryId);
    const el = document.querySelector('#featured-products');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="products"
      className="relative bg-oat py-16 sm:py-24 lg:py-28 overflow-hidden"
    >
      <CornerLeafArt className="absolute -bottom-10 -left-10 w-60 h-60 text-pine" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow-label text-leaf mb-2.5">Our Portfolio</p>
            <RevealHeading
              as="h2"
              lines={['Product Categories Built', 'for Retail & Trade']}
              className="font-serif font-semibold heading-section text-pine"
            />
          </div>
          <p className="text-sm sm:text-[15px] text-soil-muted max-w-md leading-relaxed">
            Placeholder categories tailored for grocery retail, wholesale distribution,
            HoReCa kitchens, and private label manufacturing.
          </p>
        </div>

        {/* 6 Category Cards — Swipe-snap carousel on mobile, 2/3-col grid on tablet/desktop */}
        <MobileCarousel
          ariaLabel="Product Categories"
          desktopGridClass="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6"
          cardWidthClass="w-[84%] sm:w-[68%]"
        >
          {PRODUCT_CATEGORIES.map((cat, idx) => (
            <motion.article
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: Math.min(idx * 0.06, 0.25) }}
              className="group h-full flex flex-col rounded-2xl bg-cream border border-pine/10 overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300 touch-press"
            >
              <div className="relative overflow-hidden aspect-[16/10]">
                <SmartImage
                  src={cat.image.url}
                  alt={cat.image.alt}
                  className="w-full h-full"
                  imgClassName="md:group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-pine/85 backdrop-blur-sm text-cream text-[10px] font-semibold uppercase tracking-[0.14em]">
                  {cat.skuCount}
                </span>
              </div>

              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-pine">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-sm text-soil-muted leading-relaxed">
                    {cat.shortLine}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleViewProducts(cat.id)}
                  className="mt-5 pt-4 border-t border-pine/10 inline-flex items-center justify-between w-full min-h-[44px] text-sm font-semibold text-pine hover:text-leaf transition-colors"
                >
                  <span>View products</span>
                  <span className="w-8 h-8 rounded-full bg-oat group-hover:bg-wheat text-pine flex items-center justify-center transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </motion.article>
          ))}
        </MobileCarousel>
      </div>
    </section>
  );
}
