import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LOOKBOOK_ITEMS, PRODUCTS, Product } from '../data/storeData';
import { SafeImage } from './SafeImage';

interface LookbookSectionProps {
  onSelectProduct: (product: Product) => void;
}

export const LookbookSection: React.FC<LookbookSectionProps> = ({
  onSelectProduct,
}) => {
  const handleSelectLook = (productId: string) => {
    const found = PRODUCTS.find((p) => p.id === productId);
    if (found) {
      onSelectProduct(found);
    }
  };

  return (
    <section
      id="lookbook"
      aria-labelledby="lookbook-heading"
      className="py-16 sm:py-24 bg-canvas border-b border-stone"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate mb-2">
              Editorial Study
            </p>
            <h2
              id="lookbook-heading"
              className="font-serif text-3xl sm:text-4xl text-ink font-normal"
            >
              The Lookbook
            </h2>
          </div>
          <p className="text-sm text-slate max-w-md">
            Styled pairings on a crisp gallery backdrop. Select any look to inspect
            garment details and sizing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOOKBOOK_ITEMS.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => handleSelectLook(entry.productId)}
              className="group text-left bg-surface border border-stone rounded-xl overflow-hidden transition-all duration-300 ease-out hover:border-ink/40"
            >
              <div className="aspect-[4/5] overflow-hidden bg-surface border-b border-stone">
                <SafeImage
                  src={entry.image}
                  alt={entry.title}
                  fallbackLabel={entry.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-4 sm:p-5 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-slate">
                    {entry.season}
                  </p>
                  <h3 className="font-serif text-xl text-ink font-medium mt-0.5">
                    {entry.title}
                  </h3>
                  <p className="text-xs text-slate mt-1">{entry.pieces}</p>
                </div>
                <span className="p-1.5 rounded-full border border-stone text-ink group-hover:bg-ink group-hover:text-canvas group-hover:border-ink transition-colors shrink-0">
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
