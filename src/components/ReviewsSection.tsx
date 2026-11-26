import React from 'react';
import { Star } from 'lucide-react';
import { REVIEWS } from '../data/storeData';

export const ReviewsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="py-16 sm:py-24 bg-surface/60 border-b border-stone"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-slate mb-2">
            Verified Wearers
          </p>
          <h2
            id="reviews-heading"
            className="font-serif text-3xl sm:text-4xl text-ink font-normal"
          >
            Notes on Fit &amp; Fabric
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-canvas border border-stone rounded-xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-ink"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-ink text-ink"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-forest bg-surface px-2.5 py-1 rounded-full border border-stone">
                    Verified Buyer
                  </span>
                </div>

                <p className="text-xs font-medium text-ink tracking-wide">
                  {review.fitNote}
                </p>

                <blockquote className="text-sm text-slate leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 border-t border-stone text-xs">
                <p className="font-medium text-ink">
                  {review.author} · <span className="text-slate font-normal">{review.location}</span>
                </p>
                <p className="text-slate mt-0.5">{review.purchasedItem}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
