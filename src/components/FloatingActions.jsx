import React from 'react';
import { Package, FileText, Phone, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export default function FloatingActions({ onOpenQuote }) {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappMessage
  )}`;

  const scrollToProducts = () => {
    const el = document.querySelector('#featured-products');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Floating WhatsApp Button (sits above mobile sticky bar on small screens) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with DAN Agro Food Industries"
        className="fixed right-4 bottom-20 md:bottom-6 md:right-6 z-40 min-h-[48px] min-w-[48px] px-3.5 md:px-4 rounded-full bg-leaf text-cream shadow-lg border border-cream/20 flex items-center gap-2 hover:bg-leaf-dark transition-colors touch-press"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden md:inline text-xs font-semibold tracking-wide">
          WhatsApp
        </span>
      </a>

      {/* Mobile Sticky Bottom Bar (Products • Quote • Call) */}
      <nav
        aria-label="Quick Mobile Actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-pine/95 backdrop-blur-md border-t border-wheat/30 px-3 py-2 shadow-[0_-8px_24px_rgba(14,41,30,0.28)]"
      >
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          <button
            type="button"
            onClick={scrollToProducts}
            className="min-h-[44px] rounded-xl bg-pine-light/60 text-cream flex items-center justify-center gap-1.5 text-xs font-semibold active:scale-95 transition-transform"
          >
            <Package className="w-4 h-4 text-wheat" />
            <span>Products</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenQuote({ enquiryType: 'Product Enquiry' })}
            className="min-h-[44px] rounded-xl bg-wheat text-pine flex items-center justify-center gap-1.5 text-xs font-bold active:scale-95 transition-transform shadow-sm"
          >
            <FileText className="w-4 h-4" />
            <span>Quote</span>
          </button>

          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="min-h-[44px] rounded-xl bg-pine-light/60 text-cream flex items-center justify-center gap-1.5 text-xs font-semibold active:scale-95 transition-transform"
          >
            <Phone className="w-4 h-4 text-wheat" />
            <span>Call</span>
          </a>
        </div>
      </nav>
    </>
  );
}
