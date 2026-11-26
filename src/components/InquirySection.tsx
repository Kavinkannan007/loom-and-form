import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { FAQS, PRODUCTS } from '../data/storeData';
import { formatINR } from '../utils/format';

type InquiryTab = 'sizing' | 'wholesale';

export const InquirySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<InquiryTab>('sizing');

  // Sizing Help state
  const [sizingProduct, setSizingProduct] = useState(PRODUCTS[0].name);
  const [sizingQuestion, setSizingQuestion] = useState('');
  const [sizingEmail, setSizingEmail] = useState('');
  const [sizingErrors, setSizingErrors] = useState<{
    question?: string;
    email?: string;
  }>({});
  const [sizingSubmitted, setSizingSubmitted] = useState(false);

  // Wholesale Inquiry state
  const [boutiqueName, setBoutiqueName] = useState('');
  const [city, setCity] = useState('');
  const [wholesaleMessage, setWholesaleMessage] = useState('');
  const [wholesaleEmail, setWholesaleEmail] = useState('');
  const [wholesaleErrors, setWholesaleErrors] = useState<{
    boutique?: string;
    city?: string;
    message?: string;
    email?: string;
  }>({});
  const [wholesaleSubmitted, setWholesaleSubmitted] = useState(false);

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleSizingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { question?: string; email?: string } = {};

    if (!sizingQuestion.trim() || sizingQuestion.trim().length < 10) {
      errors.question = 'Please share your height, usual size, or fit question (10+ characters).';
    }
    if (!isValidEmail(sizingEmail)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(errors).length > 0) {
      setSizingErrors(errors);
      return;
    }

    setSizingErrors({});
    setSizingSubmitted(true);
  };

  const handleWholesaleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: {
      boutique?: string;
      city?: string;
      message?: string;
      email?: string;
    } = {};

    if (!boutiqueName.trim()) {
      errors.boutique = 'Please enter your boutique or company name.';
    }
    if (!city.trim()) {
      errors.city = 'Please enter your city and country.';
    }
    if (!wholesaleMessage.trim() || wholesaleMessage.trim().length < 10) {
      errors.message = 'Please include a brief note on your store or inquiry.';
    }
    if (!isValidEmail(wholesaleEmail)) {
      errors.email = 'Please enter a valid business email address.';
    }

    if (Object.keys(errors).length > 0) {
      setWholesaleErrors(errors);
      return;
    }

    setWholesaleErrors({});
    setWholesaleSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="inquiry-heading"
      className="py-16 sm:py-24 bg-canvas border-b border-stone"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Intro & FAQs */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate mb-2">
                Atelier Concierge
              </p>
              <h2
                id="inquiry-heading"
                className="font-serif text-3xl sm:text-4xl text-ink font-normal"
              >
                Sizing Help &amp; Stockist Inquiries
              </h2>
              <p className="text-sm text-slate mt-3 leading-relaxed">
                Unsure between two sizes or interested in carrying Loom &amp; Form
                in your boutique? Our studio team responds within one business day.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-stone">
              {FAQS.map((faq) => (
                <div key={faq.question}>
                  <h3 className="text-sm font-medium text-ink">{faq.question}</h3>
                  <p className="text-xs text-slate mt-1 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Tabbed Form */}
          <div className="lg:col-span-7">
            <div className="bg-surface border border-stone rounded-xl p-6 sm:p-8">
              {/* Tabs */}
              <div
                className="inline-flex p-1 bg-canvas border border-stone rounded-full mb-6"
                role="tablist"
                aria-label="Inquiry type"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'sizing'}
                  onClick={() => setActiveTab('sizing')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all ${
                    activeTab === 'sizing'
                      ? 'bg-ink text-canvas'
                      : 'text-slate hover:text-ink'
                  }`}
                >
                  Style &amp; Sizing Help
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'wholesale'}
                  onClick={() => setActiveTab('wholesale')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all ${
                    activeTab === 'wholesale'
                      ? 'bg-ink text-canvas'
                      : 'text-slate hover:text-ink'
                  }`}
                >
                  Wholesale / Stockist Inquiry
                </button>
              </div>

              {activeTab === 'sizing' ? (
                sizingSubmitted ? (
                  <div className="py-10 text-center space-y-4">
                    <CheckCircle2
                      className="w-8 h-8 text-forest mx-auto"
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-2xl text-ink">
                      Sizing request received
                    </h3>
                    <p className="text-sm text-slate max-w-md mx-auto">
                      Our atelier stylist has received your question regarding{' '}
                      <span className="text-ink font-medium">{sizingProduct}</span> and
                      will reply to{' '}
                      <span className="text-ink font-medium">{sizingEmail}</span> shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSizingSubmitted(false);
                        setSizingQuestion('');
                        setSizingEmail('');
                      }}
                      className="px-5 py-2 text-xs font-medium border border-stone bg-canvas text-ink rounded-full hover:border-ink transition-colors"
                    >
                      Ask Another Question
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSizingSubmit} noValidate className="space-y-4">
                    <div>
                      <label
                        htmlFor="sizing-product"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        Garment
                      </label>
                      <select
                        id="sizing-product"
                        value={sizingProduct}
                        onChange={(e) => setSizingProduct(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-stone rounded-lg text-ink focus:border-ink"
                      >
                        {PRODUCTS.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name} ({formatINR(p.price)})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="sizing-question"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        Fit or Styling Question
                      </label>
                      <textarea
                        id="sizing-question"
                        rows={4}
                        value={sizingQuestion}
                        onChange={(e) => setSizingQuestion(e.target.value)}
                        placeholder="e.g. I am 5'9&quot; and usually wear a Medium—should I take M or L for an oversized drape?"
                        className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-stone rounded-lg text-ink placeholder:text-slate focus:border-ink"
                      />
                      {sizingErrors.question && (
                        <p className="text-xs text-amber mt-1">{sizingErrors.question}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="sizing-email"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        Your Email
                      </label>
                      <input
                        id="sizing-email"
                        type="email"
                        value={sizingEmail}
                        onChange={(e) => setSizingEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-stone rounded-lg text-ink placeholder:text-slate focus:border-ink"
                      />
                      {sizingErrors.email && (
                        <p className="text-xs text-amber mt-1">{sizingErrors.email}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="px-7 py-3 text-sm font-medium bg-ink text-canvas rounded-full hover:bg-ink-hover transition-colors"
                    >
                      Send Sizing Inquiry
                    </button>
                  </form>
                )
              ) : wholesaleSubmitted ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2
                    className="w-8 h-8 text-forest mx-auto"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-2xl text-ink">
                    Wholesale inquiry submitted
                  </h3>
                  <p className="text-sm text-slate max-w-md mx-auto">
                    Thank you, <span className="text-ink font-medium">{boutiqueName}</span>.
                    Our wholesale director will send our current line sheet to{' '}
                    <span className="text-ink font-medium">{wholesaleEmail}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setWholesaleSubmitted(false);
                      setBoutiqueName('');
                      setCity('');
                      setWholesaleMessage('');
                      setWholesaleEmail('');
                    }}
                    className="px-5 py-2 text-xs font-medium border border-stone bg-canvas text-ink rounded-full hover:border-ink transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleWholesaleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="wholesale-boutique"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        Boutique / Stockist Name
                      </label>
                      <input
                        id="wholesale-boutique"
                        type="text"
                        value={boutiqueName}
                        onChange={(e) => setBoutiqueName(e.target.value)}
                        placeholder="Atelier Nord"
                        className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-stone rounded-lg text-ink placeholder:text-slate focus:border-ink"
                      />
                      {wholesaleErrors.boutique && (
                        <p className="text-xs text-amber mt-1">{wholesaleErrors.boutique}</p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="wholesale-city"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        City
                      </label>
                      <input
                        id="wholesale-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Coimbatore, Tamil Nadu"
                        className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-stone rounded-lg text-ink placeholder:text-slate focus:border-ink"
                      />
                      {wholesaleErrors.city && (
                        <p className="text-xs text-amber mt-1">{wholesaleErrors.city}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="wholesale-message"
                      className="block text-xs font-medium text-ink mb-1.5"
                    >
                      Store Profile &amp; Message
                    </label>
                    <textarea
                      id="wholesale-message"
                      rows={4}
                      value={wholesaleMessage}
                      onChange={(e) => setWholesaleMessage(e.target.value)}
                      placeholder="Tell us about your curated brand mix and upcoming buying season..."
                      className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-stone rounded-lg text-ink placeholder:text-slate focus:border-ink"
                    />
                    {wholesaleErrors.message && (
                      <p className="text-xs text-amber mt-1">{wholesaleErrors.message}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="wholesale-email"
                      className="block text-xs font-medium text-ink mb-1.5"
                    >
                      Business Email
                    </label>
                    <input
                      id="wholesale-email"
                      type="email"
                      value={wholesaleEmail}
                      onChange={(e) => setWholesaleEmail(e.target.value)}
                      placeholder="buying@ateliernord.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-stone rounded-lg text-ink placeholder:text-slate focus:border-ink"
                    />
                    {wholesaleErrors.email && (
                      <p className="text-xs text-amber mt-1">{wholesaleErrors.email}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="px-7 py-3 text-sm font-medium bg-ink text-canvas rounded-full hover:bg-ink-hover transition-colors"
                  >
                    Request Line Sheet
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
