import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { STORE_INFO } from '../data/storeData';

export const Hero: React.FC = () => {
  return (
    <section
      id="top"
      className="bg-surface/60 border-b border-stone"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <p className="text-xs uppercase tracking-[0.22em] text-slate font-medium">
              Autumn / Winter Atelier Edit
            </p>
            <h1
              id="hero-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-ink font-normal"
            >
              {STORE_INFO.tagline}
            </h1>
            <p className="text-base sm:text-lg text-slate leading-relaxed max-w-xl">
              Small-batch garments cut from breathable Belgian linen, organic
              cotton twill, and traceable merino wool—crafted for quiet
              longevity.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#shop"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-ink text-canvas text-sm font-medium rounded-full hover:bg-ink-hover transition-all duration-300 ease-out"
              >
                Shop Collection
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#lookbook"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-canvas text-ink text-sm font-medium border border-stone rounded-full hover:border-ink transition-all duration-300 ease-out"
              >
                View Lookbook
              </a>
            </div>
          </div>

          {/* Editorial Photography Column */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5] max-h-[620px] w-full overflow-hidden rounded-xl border border-stone bg-surface">
              <SafeImage
                src="/images/hero-editorial.jpg"
                alt="Model wearing Loom & Form Belgian Linen Overshirt and Pleated Organic Twill Trousers in a sunlit minimalist studio"
                fallbackLabel="Autumn / Winter Atelier Edit"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-canvas/90 backdrop-blur-sm border border-stone rounded-lg px-4 py-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate">
                  Featured Silhouette
                </p>
                <p className="text-sm font-medium text-ink mt-0.5">
                  Belgian Linen Overshirt · Raw Ivory
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
