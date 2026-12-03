import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Award, Truck, Scale } from 'lucide-react';
import RevealHeading from '../components/RevealHeading';
import MobileCarousel from '../components/MobileCarousel';
import { WHY_CHOOSE_US } from '../data/productsData';

const ICONS = {
  Sprout,
  Award,
  Truck,
  Scale,
};

export default function WhyChooseUsSection() {
  return (
    <section className="relative bg-cream py-16 sm:py-24 overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="eyebrow-label text-leaf mb-2.5">Why DAN Agro</p>
          <RevealHeading
            as="h2"
            lines={['Built for Long-Term', 'Trade Partnerships']}
            className="font-serif font-semibold heading-section text-pine"
          />
          <p className="mt-3.5 text-sm sm:text-base text-soil-muted leading-relaxed">
            Distributors, retail chains, and institutional buyers rely on us for clean
            sourcing, uniform pack quality, and dependable replenishment.
          </p>
        </div>

        <MobileCarousel
          ariaLabel="Why Choose DAN Agro"
          desktopGridClass="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6"
          cardWidthClass="w-[82%] sm:w-[66%]"
        >
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICONS[item.icon] || Sprout;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="h-full rounded-2xl bg-oat/70 border border-pine/10 p-6 flex flex-col justify-between hover:border-wheat transition-colors shadow-card"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-pine text-wheat flex items-center justify-center mb-5 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-pine">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-soil-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-pine/10 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-leaf">
                  <span>0{idx + 1}</span>
                  <span>DAN Agro Standard</span>
                </div>
              </motion.div>
            );
          })}
        </MobileCarousel>
      </div>
    </section>
  );
}
