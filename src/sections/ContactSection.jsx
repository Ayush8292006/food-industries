import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import RevealHeading from '../components/RevealHeading';
import { CornerLeafArt } from '../components/BotanicalDecor';
import { SITE_CONFIG } from '../data/siteConfig';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    enquiryType: SITE_CONFIG.enquiryTypes[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative bg-cream py-16 sm:py-24 lg:py-28 overflow-hidden"
    >
      <CornerLeafArt className="absolute -top-10 -left-10 w-60 h-60 text-pine" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="eyebrow-label text-leaf mb-2.5">Contact Us</p>
          <RevealHeading
            as="h2"
            lines={['Let’s Discuss Your', 'Supply Requirements']}
            className="font-serif font-semibold heading-section text-pine"
          />
          <p className="mt-3.5 text-sm sm:text-base text-soil-muted leading-relaxed">
            Reach out for wholesale catalogues, bulk institutional pricing, private label
            enquiries, export shipments, or regional distributorship.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: Full Enquiry Form */}
          <div className="lg:col-span-7 rounded-3xl bg-oat/70 border border-pine/12 p-6 sm:p-8 lg:p-10 shadow-card">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-leaf/15 text-leaf flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-pine">
                  Thank You for Reaching Out
                </h3>
                <p className="mt-2 text-sm sm:text-base text-soil-muted max-w-md mx-auto">
                  Your demo enquiry under <strong className="text-pine">{formData.enquiryType}</strong>{' '}
                  has been logged. Connect your backend endpoint or email service here for
                  live submissions.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      company: '',
                      phone: '',
                      email: '',
                      enquiryType: SITE_CONFIG.enquiryTypes[0],
                      message: '',
                    });
                  }}
                  className="mt-6 min-h-[44px] px-6 py-2.5 rounded-full bg-pine text-cream text-sm font-semibold hover:bg-pine-light transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-pine/80 mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-cream border border-pine/15 text-sm text-soil focus:border-leaf outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold uppercase tracking-wider text-pine/80 mb-1.5"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      placeholder="Company name"
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-cream border border-pine/15 text-sm text-soil focus:border-leaf outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-pine/80 mb-1.5"
                    >
                      Phone *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-cream border border-pine/15 text-sm text-soil focus:border-leaf outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-pine/80 mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-cream border border-pine/15 text-sm text-soil focus:border-leaf outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-xs font-semibold uppercase tracking-wider text-pine/80 mb-1.5"
                  >
                    Enquiry Type *
                  </label>
                  <select
                    id="contact-type"
                    value={formData.enquiryType}
                    onChange={(e) =>
                      setFormData({ ...formData, enquiryType: e.target.value })
                    }
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-cream border border-pine/15 text-sm text-soil focus:border-leaf outline-none"
                  >
                    {SITE_CONFIG.enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-pine/80 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your required products, pack sizes, volumes, or target region..."
                    className="w-full px-4 py-3 rounded-xl bg-cream border border-pine/15 text-sm text-soil focus:border-leaf outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-full bg-wheat text-pine font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-wheat-soft transition-colors shadow-sm touch-press"
                >
                  Send Enquiry
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right: Editable Contact Info + Map Placeholder */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-3xl bg-pine text-cream p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-wheat/15 border border-wheat/30 text-wheat flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-wheat font-semibold">
                    Manufacturing Unit &amp; Office
                  </p>
                  <p className="text-sm text-cream/90 mt-1 leading-relaxed">
                    {SITE_CONFIG.contact.addressLine1}
                    <br />
                    {SITE_CONFIG.contact.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-wheat/15 border border-wheat/30 text-wheat flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-wheat font-semibold">
                    Trade Desk Phone
                  </p>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="text-sm text-cream/90 hover:text-wheat transition-colors mt-1 inline-block"
                  >
                    {SITE_CONFIG.contact.phoneDisplay} (Editable)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-wheat/15 border border-wheat/30 text-wheat flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-wheat font-semibold">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="text-sm text-cream/90 hover:text-wheat transition-colors mt-1 inline-block break-all"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-wheat/15 border border-wheat/30 text-wheat flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-wheat font-semibold">
                    Business Hours
                  </p>
                  <p className="text-sm text-cream/90 mt-1">
                    {SITE_CONFIG.contact.businessHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map Placeholder (styled editorial map card — swap with real Google Maps iframe embed) */}
            <div className="relative flex-1 min-h-[230px] rounded-3xl overflow-hidden border border-pine/15 bg-oat shadow-card flex flex-col justify-between p-5">
              {/* Subtle topographic map grid background */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 240"
                className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <pattern id="map-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#153B2B" strokeWidth="0.6" strokeOpacity="0.25" />
                  </pattern>
                </defs>
                <rect width="400" height="240" fill="url(#map-grid)" />
                <path d="M -20 180 Q 110 130 210 150 T 420 90" fill="none" stroke="#3F7D3A" strokeWidth="4" strokeOpacity="0.25" />
                <path d="M 80 -10 Q 120 110 165 250" fill="none" stroke="#E3A82B" strokeWidth="3" strokeOpacity="0.45" />
                <path d="M -10 75 Q 190 95 410 175" fill="none" stroke="#153B2B" strokeWidth="2" strokeOpacity="0.2" strokeDasharray="6 4" />
              </svg>

              {/* Center Location Pin */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-cream/95 border border-pine/15 text-[10px] font-semibold uppercase tracking-[0.14em] text-pine">
                  Google Map Placeholder
                </span>
                <span className="text-[11px] font-mono text-pine/70 bg-cream/90 px-2.5 py-1 rounded-full border border-pine/10">
                  Agro Food Park
                </span>
              </div>

              <div className="relative z-10 my-4 flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 rounded-full bg-pine text-wheat shadow-lg border-4 border-cream flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <p className="mt-2 font-serif font-semibold text-base text-pine bg-cream/90 px-3 py-0.5 rounded-full">
                  DAN Agro Food Industries
                </p>
              </div>

              <div className="relative z-10 px-3.5 py-2.5 rounded-xl bg-pine/95 text-cream text-[11px] flex items-center justify-between gap-2">
                <span>Replace with verified Google Maps iframe in siteConfig.js</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
