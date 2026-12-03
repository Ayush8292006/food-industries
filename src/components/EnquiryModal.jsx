import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export default function EnquiryModal({ isOpen, onClose, initialContext }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    enquiryType: SITE_CONFIG.enquiryTypes[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setFormData((prev) => ({
        ...prev,
        enquiryType: initialContext?.enquiryType || SITE_CONFIG.enquiryTypes[0],
        message: initialContext?.productName
          ? `Interested in wholesale/trade pricing and pack details for: ${initialContext.productName}.`
          : initialContext?.defaultMessage || '',
      }));
    }
  }, [isOpen, initialContext]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-pine-deep/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal panel */}
          <motion.div
            className="relative z-10 w-full max-w-lg max-h-[90svh] overflow-y-auto rounded-2xl bg-cream border border-pine/15 shadow-editorial p-6 sm:p-8"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="eyebrow-label text-leaf">Trade &amp; Supply Desk</p>
                <h3
                  id="enquiry-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-pine mt-1"
                >
                  Request a Quote
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quote modal"
                className="min-h-[44px] min-w-[44px] rounded-full border border-pine/15 flex items-center justify-center text-pine hover:bg-oat transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-leaf/15 text-leaf flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="font-serif text-2xl font-semibold text-pine">
                  Enquiry Recorded (Demo)
                </h4>
                <p className="mt-2 text-sm text-soil-muted max-w-sm mx-auto leading-relaxed">
                  Thank you, <span className="font-medium text-soil">{formData.name || 'Partner'}</span>.
                  In the live deployment, this form routes directly to the DAN Agro B2B sales desk.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-pine text-cream font-medium text-sm hover:bg-pine-light transition-colors"
                >
                  Return to Website
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-pine/80 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white/80 border border-pine/15 text-soil text-sm focus:border-leaf focus:ring-1 focus:ring-leaf outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-pine/80 mb-1.5">
                      Company / Firm
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Business name"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white/80 border border-pine/15 text-soil text-sm focus:border-leaf focus:ring-1 focus:ring-leaf outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-pine/80 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white/80 border border-pine/15 text-soil text-sm focus:border-leaf focus:ring-1 focus:ring-leaf outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-pine/80 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white/80 border border-pine/15 text-soil text-sm focus:border-leaf focus:ring-1 focus:ring-leaf outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-pine/80 mb-1.5">
                    Enquiry Type
                  </label>
                  <select
                    value={formData.enquiryType}
                    onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white/80 border border-pine/15 text-soil text-sm focus:border-leaf focus:ring-1 focus:ring-leaf outline-none"
                  >
                    {SITE_CONFIG.enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-pine/80 mb-1.5">
                    Requirement Details *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share product categories, pack sizes, approximate volume, or delivery city..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/80 border border-pine/15 text-soil text-sm focus:border-leaf focus:ring-1 focus:ring-leaf outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-wheat text-pine font-semibold text-sm hover:bg-wheat-soft transition-colors shadow-sm"
                >
                  Submit Enquiry
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
