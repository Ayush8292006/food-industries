import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, CheckCircle2 } from 'lucide-react';
import RevealHeading from '../components/RevealHeading';
import { CornerWheatArt } from '../components/BotanicalDecor';
import { DISTRIBUTOR_BENEFITS } from '../data/productsData';

export default function DistributorSection() {
  const [form, setForm] = useState({
    name: '',
    firm: '',
    region: '',
    phone: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="distributors"
      className="relative bg-cream py-16 sm:py-24 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-pine text-cream overflow-hidden shadow-editorial p-6 sm:p-10 lg:p-14">
          <CornerWheatArt
            className="absolute -bottom-10 -right-10 w-64 h-64 text-wheat"
            color="#E3A82B"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Pitch & Benefits */}
            <div className="lg:col-span-6">
              <p className="eyebrow-label text-wheat mb-2.5">Distribution Network</p>
              <RevealHeading
                as="h2"
                lines={['Become a DAN Agro', 'Distribution Partner']}
                className="font-serif font-semibold heading-section text-cream"
              />
              <p className="mt-4 text-sm sm:text-base text-cream/80 leading-relaxed max-w-xl">
                We are expanding our wholesale and retail distribution network across key
                regional markets. Partner with a dependable manufacturer offering clean,
                high-repeat food staples.
              </p>

              <ul className="mt-6 space-y-3">
                {DISTRIBUTOR_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-wheat/20 text-wheat flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </span>
                    <span className="text-sm text-cream/90 leading-snug">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Short Application Form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <div className="rounded-2xl bg-cream text-soil p-6 sm:p-8 shadow-lg border border-wheat/30">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-pine">
                  Distributor Interest Form
                </h3>
                <p className="text-xs sm:text-sm text-soil-muted mt-1">
                  Share your territory details and our trade coordinator will connect.
                </p>

                {submitted ? (
                  <div className="py-8 text-center">
                    <div className="w-12 h-12 mx-auto rounded-full bg-leaf/15 text-leaf flex items-center justify-center mb-3">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <p className="font-serif text-xl font-semibold text-pine">
                      Application Received (Demo)
                    </p>
                    <p className="mt-1.5 text-sm text-soil-muted">
                      Thank you, {form.name}. Our regional trade team will review your
                      territory enquiry for {form.region}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', firm: '', region: '', phone: '' });
                      }}
                      className="mt-5 min-h-[44px] px-5 py-2 rounded-full border border-pine/20 text-xs font-semibold uppercase tracking-wider text-pine hover:bg-oat transition-colors"
                    >
                      Submit Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-pine/80 mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Full name"
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-pine/15 text-sm text-soil focus:border-leaf outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-pine/80 mb-1">
                          Firm / Agency Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.firm}
                          onChange={(e) => setForm({ ...form, firm: e.target.value })}
                          placeholder="Business name"
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-pine/15 text-sm text-soil focus:border-leaf outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-pine/80 mb-1">
                          City &amp; State *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.region}
                          onChange={(e) => setForm({ ...form, region: e.target.value })}
                          placeholder="e.g., Jaipur, Rajasthan"
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-pine/15 text-sm text-soil focus:border-leaf outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-pine/80 mb-1">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-pine/15 text-sm text-soil focus:border-leaf outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full min-h-[48px] mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-wheat text-pine font-semibold text-sm hover:bg-wheat-soft transition-colors shadow-sm"
                    >
                      Apply for Distributorship
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
