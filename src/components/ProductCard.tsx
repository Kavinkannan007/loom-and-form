import React, { useState } from 'react';
import { Check, Eye, Plus } from 'lucide-react';
import { ColorVariant, Product, SizeOption } from '../data/storeData';
import { formatINR } from '../utils/format';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product, color: ColorVariant, size: SizeOption) => void;
  onAddToBag: (product: Product, color: ColorVariant, size: SizeOption) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToBag,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorVariant>(
    product.colors[0]
  );
  const [selectedSize, setSelectedSize] = useState<SizeOption>(
    product.sizes.includes('M') ? 'M' : product.sizes[0]
  );
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToBag(product, selectedColor, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <article className="group flex flex-col bg-surface border border-stone rounded-xl overflow-hidden transition-all duration-300 ease-out hover:border-ink/40">
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-surface border-b border-stone">
        <SafeImage
          src={product.image}
          alt={`${product.name} in ${selectedColor.name}`}
          fallbackLabel={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 text-[11px] font-medium tracking-wide bg-canvas/90 backdrop-blur-sm text-ink border border-stone rounded-full">
            {product.tag}
          </span>
          <span
            className={`px-2.5 py-1 text-[11px] font-medium tracking-wide bg-canvas/90 backdrop-blur-sm border rounded-full ${
              product.stockStatus === 'In Stock'
                ? 'text-forest border-forest/30'
                : 'text-amber border-amber/30'
            }`}
          >
            {product.stockStatus}
          </span>
        </div>

        {/* Quick View Trigger */}
        <button
          type="button"
          onClick={() => onQuickView(product, selectedColor, selectedSize)}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-canvas/95 text-ink border border-stone rounded-full shadow-sm hover:bg-ink hover:text-canvas hover:border-ink transition-all duration-300 ease-out"
          aria-label={`Quick view ${product.name}`}
        >
          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          Quick View
        </button>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-serif text-xl text-ink font-medium leading-snug">
              <button
                type="button"
                onClick={() => onQuickView(product, selectedColor, selectedSize)}
                className="text-left hover:underline underline-offset-4"
              >
                {product.name}
              </button>
            </h3>
            <span className="text-sm font-semibold text-ink whitespace-nowrap">
              {formatINR(product.price)}
            </span>
          </div>
          <p className="text-xs text-slate mt-1 line-clamp-1">{product.fabric}</p>

          {/* Color Swatches */}
          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2" role="group" aria-label={`Color options for ${product.name}`}>
              {product.colors.map((color) => {
                const isSelected = color.name === selectedColor.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    title={color.name}
                    aria-label={`Select color ${color.name}`}
                    aria-pressed={isSelected}
                    className={`w-5 h-5 rounded-full border transition-all duration-200 ${
                      isSelected
                        ? 'ring-2 ring-ink ring-offset-2 ring-offset-surface border-ink'
                        : 'border-stone hover:border-ink/60'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
            <span className="text-[11px] text-slate">{selectedColor.name}</span>
          </div>

          {/* Quick Size Pills */}
          <div
            className="mt-3 flex flex-wrap gap-1.5"
            role="group"
            aria-label={`Size options for ${product.name}`}
          >
            {product.sizes.map((size) => {
              const isSelected = size === selectedSize;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={isSelected}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-full border transition-all duration-200 ${
                    isSelected
                      ? 'bg-ink text-canvas border-ink'
                      : 'bg-canvas text-slate border-stone hover:border-ink/50 hover:text-ink'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Add to Bag */}
        <button
          type="button"
          onClick={handleAdd}
          className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs sm:text-sm font-medium rounded-full transition-all duration-300 ease-out ${
            justAdded
              ? 'bg-forest text-canvas'
              : 'bg-ink text-canvas hover:bg-ink-hover'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-4 h-4" aria-hidden="true" />
              Added to Bag
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" aria-hidden="true" />
              Add to Bag
            </>
          )}
        </button>
      </div>
    </article>
  );
};
