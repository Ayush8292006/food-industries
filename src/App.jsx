import React, { useEffect, useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import OpeningPreloader from './components/OpeningPreloader';
import CursorFollower from './components/CursorFollower';
import Navbar from './components/Navbar';
import EnquiryModal from './components/EnquiryModal';
import FloatingActions from './components/FloatingActions';

import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ProductCategoriesSection from './sections/ProductCategoriesSection';
import FeaturedProductsSection from './sections/FeaturedProductsSection';
import FarmToPackSection from './sections/FarmToPackSection';
import ManufacturingSection from './sections/ManufacturingSection';
import QualitySection from './sections/QualitySection';
import PrivateLabelSection from './sections/PrivateLabelSection';
import WhyChooseUsSection from './sections/WhyChooseUsSection';
import StatsBandSection from './sections/StatsBandSection';
import DistributorSection from './sections/DistributorSection';
import TestimonialsSection from './sections/TestimonialsSection';
import ContactSection from './sections/ContactSection';
import FooterSection from './sections/FooterSection';

gsap.registerPlugin(ScrollTrigger);

const OBSERVED_SECTIONS = [
  'home',
  'about',
  'products',
  'manufacturing',
  'quality',
  'private-label',
  'distributors',
  'contact',
];

function HomePage() {
  const [introDone, setIntroDone] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSection, setActiveSection] = useState('home');
  const [quoteModal, setQuoteModal] = useState({
    open: false,
    context: null,
  });

  const handleOpenQuote = useCallback((context = {}) => {
    setQuoteModal({ open: true, context });
  }, []);

  const handleCloseQuote = useCallback(() => {
    setQuoteModal((prev) => ({ ...prev, open: false }));
  }, []);

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  // Refresh ScrollTrigger once intro finishes or category filter changes
  useEffect(() => {
    if (!introDone) return;
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);
    return () => clearTimeout(t);
  }, [introDone, activeCategory]);

  // Active section tracker for Navbar underline
  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      Boolean
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-cream text-soil overflow-x-clip">
      {/* Faint 3% paper grain texture */}
      <div className="paper-grain-overlay" aria-hidden="true" />

      {/* Desktop-only golden wheat cursor follower */}
      <CursorFollower />

      {/* First-visit-only opening preloader */}
      <OpeningPreloader onComplete={() => setIntroDone(true)} />

      {/* Section 1: Navbar */}
      <Navbar
        introDone={introDone}
        onOpenQuote={handleOpenQuote}
        activeSection={activeSection}
      />

      <main>
        {/* Section 2: Hero */}
        <HeroSection introDone={introDone} onOpenQuote={handleOpenQuote} />

        {/* Section 3: Marquee */}
        <MarqueeSection />

        {/* Section 4: About Us */}
        <AboutSection />

        {/* Section 5: Product Categories */}
        <ProductCategoriesSection onSelectCategory={setActiveCategory} />

        {/* Section 6: Featured Products (Pinned Horizontal Desktop / Swipe Mobile) */}
        <FeaturedProductsSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onOpenQuote={handleOpenQuote}
        />

        {/* Section 7: Farm to Pack (Pinned GSAP ScrollTrigger Story) */}
        <FarmToPackSection />

        {/* Section 8: Manufacturing & Infrastructure (Forest Pine) */}
        <ManufacturingSection />

        {/* Section 9: Quality & Safety */}
        <QualitySection />

        {/* Section 10: Private Label & Export */}
        <PrivateLabelSection onOpenQuote={handleOpenQuote} />

        {/* Section 11: Why Choose Us */}
        <WhyChooseUsSection />

        {/* Section 12: Stats Band (Forest Pine) */}
        <StatsBandSection />

        {/* Section 13: Become a Distributor */}
        <DistributorSection />

        {/* Section 14: Testimonials */}
        <TestimonialsSection />

        {/* Section 15: Contact */}
        <ContactSection />
      </main>

      {/* Section 16: Footer */}
      <FooterSection onSelectCategory={setActiveCategory} />

      {/* Floating WhatsApp + Mobile Sticky Bottom Bar */}
      <FloatingActions onOpenQuote={handleOpenQuote} />

      {/* Interactive Quote / Enquiry Modal */}
      <EnquiryModal
        isOpen={quoteModal.open}
        onClose={handleCloseQuote}
        initialContext={quoteModal.context}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}
