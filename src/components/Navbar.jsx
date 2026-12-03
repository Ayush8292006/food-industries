import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import Wordmark from './Wordmark';
import { SITE_CONFIG } from '../data/siteConfig';

export default function Navbar({ introDone, onOpenQuote, activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={introDone ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-md border-b border-pine/15 shadow-[0_6px_24px_-12px_rgba(21,59,43,0.16)] py-2.5'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="shrink-0 focus-visible:outline-wheat rounded-lg"
            aria-label="DAN Agro Food Industries Home"
          >
            <Wordmark theme={scrolled ? 'dark' : 'light'} size="sm" />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {SITE_CONFIG.navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-3 py-2 text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap ${
                    scrolled
                      ? isActive
                        ? 'text-pine font-semibold'
                        : 'text-soil/80 hover:text-leaf'
                      : isActive
                      ? 'text-wheat font-semibold'
                      : 'text-cream/90 hover:text-wheat'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className={`absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full ${
                        scrolled ? 'bg-wheat-dark' : 'bg-wheat'
                      }`}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote({ enquiryType: 'Product Enquiry' })}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 rounded-full bg-wheat text-pine font-semibold text-sm hover:bg-wheat-soft transition-colors shadow-sm"
            >
              Get a Quote
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {/* Mobile / Tablet Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`xl:hidden min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center border transition-colors ${
                scrolled
                  ? 'border-pine/20 bg-oat/70 text-pine hover:bg-oat'
                  : 'border-cream/30 bg-pine/40 text-cream hover:bg-pine/70'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-Screen Animated Forest Pine Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[80] bg-pine text-cream flex flex-col justify-between overflow-y-auto px-6 py-5"
            initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.9 }}
            animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
            exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.9 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Header row */}
            <div className="flex items-center justify-between">
              <Wordmark theme="light" size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="min-h-[44px] min-w-[44px] rounded-full border border-cream/25 flex items-center justify-center text-cream hover:border-wheat hover:text-wheat transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Links */}
            <nav className="my-8 flex flex-col gap-1" aria-label="Mobile links">
              {SITE_CONFIG.navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.04, duration: 0.35 }}
                  className="py-3 border-b border-cream/10 flex items-center justify-between font-serif text-2xl sm:text-3xl text-cream hover:text-wheat transition-colors min-h-[48px]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-5 h-5 text-wheat/70" />
                </motion.a>
              ))}
            </nav>

            {/* Footer CTA inside menu */}
            <div className="pt-4 border-t border-cream/15 flex flex-col sm:flex-row gap-3 pb-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote({ enquiryType: 'Product Enquiry' });
                }}
                className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-wheat text-pine font-semibold text-sm px-6"
              >
                Get a Quote
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-cream/25 text-cream font-medium text-sm px-6 hover:border-wheat hover:text-wheat transition-colors"
              >
                <Phone className="w-4 h-4 text-wheat" />
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
