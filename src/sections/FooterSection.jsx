import React from 'react';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import Wordmark from '../components/Wordmark';
import { CornerWheatArt } from '../components/BotanicalDecor';
import { SITE_CONFIG } from '../data/siteConfig';
import { PRODUCT_CATEGORIES } from '../data/productsData';

export default function FooterSection({ onSelectCategory }) {
  const handleLink = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative bg-pine-deep text-cream pt-16 pb-28 md:pb-12 overflow-hidden border-t border-wheat/25">
      {/* Subtle botanical wheat illustration */}
      <CornerWheatArt
        className="absolute bottom-0 right-0 w-72 h-72 text-wheat"
        color="#E3A82B"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-cream/12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Wordmark theme="light" size="md" />
            <p className="mt-4 text-sm text-cream/75 leading-relaxed max-w-sm">
              Processing and supplying clean, consistent packaged food products from farm
              to shelf for distributors, retail chains, institutional buyers, and
              households.
            </p>
            <p className="mt-4 font-serif italic text-wheat text-sm">
              {SITE_CONFIG.brand.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow-label text-wheat mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {SITE_CONFIG.navLinks.slice(0, 6).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLink(e, link.href)}
                    className="text-sm text-cream/80 hover:text-wheat transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow-label text-wheat mb-4">Products</h3>
            <ul className="space-y-2.5">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#featured-products"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCategory?.(cat.id);
                      const el = document.querySelector('#featured-products');
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="text-sm text-cream/80 hover:text-wheat transition-colors"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow-label text-wheat mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-wheat shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.addressLine1}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-wheat shrink-0" />
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="hover:text-wheat transition-colors"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-wheat shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-wheat transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {SITE_CONFIG.socials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  onClick={(e) => handleLink(e, soc.href)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-cream/20 text-xs text-cream/80 hover:border-wheat hover:text-wheat transition-colors"
                >
                  {soc.name}
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 md:pr-36 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-cream/60">
          <p>{SITE_CONFIG.brand.copyright}</p>
          <p className="text-[11px] text-cream/50">{SITE_CONFIG.brand.demoNote}</p>
        </div>
      </div>
    </footer>
  );
}
