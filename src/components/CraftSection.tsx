import React from 'react';
import { CRAFT_STORY } from '../data/storeData';
import { SafeImage } from './SafeImage';

export const CraftSection: React.FC = () => {
  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      className="py-16 sm:py-24 bg-surface/60 border-b border-stone"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Studio Photography */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] sm:aspect-[5/4] overflow-hidden rounded-xl border border-stone bg-surface">
              <SafeImage
                src={CRAFT_STORY.image}
                alt="Bolts of natural undyed organic cotton, Belgian linen, and merino wool in the Loom & Form atelier"
                fallbackLabel="Loom & Form Atelier"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Brand Philosophy + Stats */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate mb-2">
                {CRAFT_STORY.eyebrow}
              </p>
              <h2
                id="craft-heading"
                className="font-serif text-3xl sm:text-4xl text-ink font-normal leading-tight"
              >
                {CRAFT_STORY.headline}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate leading-relaxed">
              {CRAFT_STORY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-stone grid grid-cols-3 gap-4 sm:gap-6">
              {CRAFT_STORY.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl sm:text-4xl text-ink font-normal">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate mt-1 tracking-wide">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
