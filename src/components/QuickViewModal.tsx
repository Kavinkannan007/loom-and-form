import React, { useEffect, useState } from 'react';
import { Check, Ruler, X } from 'lucide-react';
import { ColorVariant, Product, SizeOption } from '../data/storeData';
import { formatINR } from '../utils/format';
import { SafeImage } from './SafeImage';

interface QuickViewModalProps {
  product: Product | null;
  initialColor?: ColorVariant;
  initialSize?: SizeOption;
  onClose: () => void;
  onAddToBag: (product: Product, color: ColorVariant, size: SizeOption) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  initialColor,
  initialSize,
  onClose,
  onAddToBag,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorVariant | null>(null);
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColor(initialColor || product.colors[0]);
      setSelectedSize(
        initialSize && product.sizes.includes(initialSize)
          ? initialSize
          : product.sizes[0]
      );
      setShowSizeGuide(false);
      setAdded(false);
    }
  }, [product, initialColor, initialSize]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product || !selectedColor) return null;

  const handleAdd = () => {
    onAddToBag(product, selectedColor, selectedSize);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-canvas border border-stone rounded-xl shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 p-2 bg-canvas/90 border border-stone rounded-full text-ink hover:bg-ink hover:text-canvas transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Left: Product Image */}
        <div className="bg-surface border-b md:border-b-0 md:border-r border-stone aspect-[4/5] md:aspect-auto">
          <SafeImage
            src={product.image}
            alt={`${product.name} in ${selectedColor.name}`}
            fallbackLabel={product.name}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Right: Garment Details */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-slate">
                <span>{product.category}</span>
                <span>·</span>
                <span
                  className={
                    product.stockStatus === 'In Stock'
                      ? 'text-forest font-medium'
                      : 'text-amber font-medium'
                  }
                >
                  {product.stockStatus}
                </span>
              </div>
              <h2
                id="quick-view-title"
                className="font-serif text-3xl text-ink font-normal mt-1"
              >
                {product.name}
              </h2>
              <p className="text-lg font-semibold text-ink mt-1">
                {formatINR(product.price)}
              </p>
            </div>

            <p className="text-sm text-slate leading-relaxed">
              {product.description}
            </p>

            <div className="p-3.5 bg-surface border border-stone rounded-lg space-y-1">
              <p className="text-xs font-medium text-ink">
                Fabric: <span className="font-normal text-slate">{product.fabric}</span>
              </p>
              <p className="text-xs font-medium text-ink">
                Fit: <span className="font-normal text-slate">{product.fitNotes}</span>
              </p>
            </div>

            {/* Color Selection */}
            <div>
              <p className="text-xs font-medium text-ink mb-2">
                Color: <span className="text-slate font-normal">{selectedColor.name}</span>
              </p>
              <div className="flex items-center gap-2.5">
                {product.colors.map((color) => {
                  const active = color.name === selectedColor.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Select color ${color.name}`}
                      aria-pressed={active}
                      className={`w-6 h-6 rounded-full border transition-all ${
                        active
                          ? 'ring-2 ring-ink ring-offset-2 border-ink'
                          : 'border-stone hover:border-ink/60'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size Selection & Size Guide Toggle */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium text-ink">
                  Size: <span className="text-slate font-normal">{selectedSize}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs text-ink underline underline-offset-4 hover:text-slate transition-colors"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  {showSizeGuide ? 'Hide Size Guide' : 'Size Guide'}
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={active}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-full border transition-all ${
                        active
                          ? 'bg-ink text-canvas border-ink'
                          : 'bg-canvas text-ink border-stone hover:border-ink'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Size Guide Table */}
            {showSizeGuide && (
              <div className="border border-stone rounded-lg overflow-hidden bg-surface">
                <div className="px-3.5 py-2 border-b border-stone flex items-center justify-between">
                  <span className="text-xs font-medium text-ink">
                    Garment Measurements (Inches)
                  </span>
                  <span className="text-[11px] text-slate">Small-batch tolerances ±0.5&quot;</span>
                </div>
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-stone text-slate">
                      <th className="py-2 px-3 font-medium">Size</th>
                      <th className="py-2 px-3 font-medium">Chest / Hip</th>
                      <th className="py-2 px-3 font-medium">Waist</th>
                      <th className="py-2 px-3 font-medium">Length</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone">
                    {product.sizeGuide.map((row) => (
                      <tr
                        key={row.size}
                        className={
                          row.size === selectedSize ? 'bg-canvas font-medium text-ink' : 'text-slate'
                        }
                      >
                        <td className="py-1.5 px-3 text-ink">{row.size}</td>
                        <td className="py-1.5 px-3">{row.chest}</td>
                        <td className="py-1.5 px-3">{row.waist}</td>
                        <td className="py-1.5 px-3">{row.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Fabric Care */}
            <div>
              <p className="text-xs font-medium text-ink mb-1.5">Fabric Care</p>
              <ul className="space-y-1 text-xs text-slate list-disc list-inside">
                {product.careInstructions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`w-full py-3.5 px-6 text-sm font-medium rounded-full transition-all duration-300 ease-out inline-flex items-center justify-center gap-2 ${
              added
                ? 'bg-forest text-canvas'
                : 'bg-ink text-canvas hover:bg-ink-hover'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                Added to Bag
              </>
            ) : (
              `Add to Bag · ${formatINR(product.price)}`
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
