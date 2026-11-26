import React, { useState } from 'react';
import { Check, Copy, Mail, MapPin } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export const FooterSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(STORE_INFO.showroom.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-surface/70 text-ink">
      {/* Showroom & Newsletter Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-stone">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Showroom & Policies Card */}
          <div className="lg:col-span-7 bg-canvas border border-stone rounded-xl p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-slate">
                  Flagship Showroom &amp; Care
                </p>
                <h2 className="font-serif text-2xl text-ink mt-0.5">
                  {STORE_INFO.showroom.name}
                </h2>
              </div>
              <a
                href={`mailto:${STORE_INFO.showroom.email}`}
                className="inline-flex items-center gap-1.5 text-xs text-ink underline underline-offset-4 hover:text-slate"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                {STORE_INFO.showroom.email}
              </a>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-surface border border-stone rounded-lg">
              <div className="flex items-start gap-2.5 text-xs text-ink">
                <MapPin className="w-4 h-4 text-slate shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium">{STORE_INFO.showroom.address}</p>
                  <p className="text-slate mt-0.5">{STORE_INFO.showroom.hours}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-canvas border border-stone rounded-full hover:border-ink transition-colors self-start sm:self-center shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                    <span className="text-forest">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate leading-relaxed">
              <div>
                <p className="font-medium text-ink mb-1">Shipping</p>
                <p>{STORE_INFO.shippingSummary}</p>
              </div>
              <div>
                <p className="font-medium text-ink mb-1">Returns &amp; Exchanges</p>
                <p>{STORE_INFO.returnsSummary}</p>
              </div>
            </div>
          </div>

          {/* Newsletter Card */}
          <div className="lg:col-span-5 bg-canvas border border-stone rounded-xl p-6 sm:p-7 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-slate">
              Private Dispatch
            </p>
            <h2 className="font-serif text-2xl text-ink font-normal">
              Get 10% off your first order
            </h2>
            <p className="text-xs text-slate leading-relaxed">
              Receive early access to small-batch seasonal releases, fabric notes,
              and private showroom appointments. Use code{' '}
              <span className="font-medium text-ink">WELCOME10</span> at checkout.
            </p>

            {subscribed ? (
              <div className="p-3.5 bg-surface border border-forest/30 rounded-lg text-xs text-forest flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Welcome to Loom &amp; Form. Use code <strong>WELCOME10</strong> in
                  your bag for 10% off.
                </span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address for newsletter"
                    className="flex-1 px-4 py-2.5 text-sm bg-surface border border-stone rounded-full text-ink placeholder:text-slate focus:bg-canvas focus:border-ink"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-medium bg-ink text-canvas rounded-full hover:bg-ink-hover transition-colors whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </div>
                {newsletterError && (
                  <p className="text-xs text-amber">{newsletterError}</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate">
        <div className="flex items-center gap-4">
          <span className="font-serif text-lg text-ink font-medium">
            {STORE_INFO.brandName}
          </span>
          <span>© {new Date().getFullYear()} Loom &amp; Form Studio</span>
        </div>

        <div className="flex items-center gap-6">
          <a href="#shop" className="hover:text-ink transition-colors">
            Shop
          </a>
          <a href="#lookbook" className="hover:text-ink transition-colors">
            Lookbook
          </a>
          <a href="#craft" className="hover:text-ink transition-colors">
            Craft
          </a>
          {STORE_INFO.socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="hover:text-ink transition-colors"
            >
              {social.label}
            </a>
          ))}
        </div>

        <p className="text-[11px] tracking-wide">
          Crafted in Coimbatore, Tamil Nadu · Small-Batch Atelier
        </p>
      </div>
    </footer>
  );
};
