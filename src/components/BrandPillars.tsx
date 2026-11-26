import React from 'react';
import { BRAND_PILLARS } from '../data/storeData';

export const BrandPillars: React.FC = () => {
  return (
    <section
      aria-label="Brand commitments"
      className="bg-canvas border-b border-stone"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone">
          {BRAND_PILLARS.map((pillar, index) => (
            <div key={pillar.title} className="py-8 md:px-8 first:md:pl-0 last:md:pr-0">
              <p className="text-[11px] uppercase tracking-[0.18em] text-slate mb-2">
                0{index + 1}
              </p>
              <h2 className="font-serif text-xl text-ink font-medium mb-1.5">
                {pillar.title}
              </h2>
              <p className="text-sm text-slate leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
