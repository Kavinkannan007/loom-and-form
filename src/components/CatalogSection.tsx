import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  Category,
  ColorVariant,
  PRODUCTS,
  Product,
  ProductTag,
  SizeOption,
} from '../data/storeData';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  searchInputRef: React.RefObject<HTMLInputElement>;
  onQuickView: (product: Product, color: ColorVariant, size: SizeOption) => void;
  onAddToBag: (product: Product, color: ColorVariant, size: SizeOption) => void;
}

const CATEGORIES: ('All' | Category)[] = [
  'All',
  'Tops & Shirts',
  'Outerwear',
  'Trousers',
  'Essentials',
];

const TAG_FILTERS: ('All' | ProductTag)[] = [
  'All',
  'New Arrival',
  'Bestseller',
  'Organic Cotton',
];

const SIZE_FILTERS: ('All' | SizeOption)[] = ['All', 'XS', 'S', 'M', 'L', 'XL'];

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  searchInputRef,
  onQuickView,
  onAddToBag,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | Category>('All');
  const [selectedTag, setSelectedTag] = useState<'All' | ProductTag>('All');
  const [selectedSize, setSelectedSize] = useState<'All' | SizeOption>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      if (selectedTag !== 'All' && product.tag !== selectedTag) {
        return false;
      }
      if (selectedSize !== 'All' && !product.sizes.includes(selectedSize)) {
        return false;
      }
      if (q) {
        const haystack =
          `${product.name} ${product.fabric} ${product.description} ${product.fitNotes} ${product.category}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, selectedTag, selectedSize, sortBy, searchQuery]);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedTag !== 'All' ||
    selectedSize !== 'All' ||
    searchQuery.trim() !== '' ||
    sortBy !== 'featured';

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedTag('All');
    setSelectedSize('All');
    setSortBy('featured');
    setSearchQuery('');
  };

  return (
    <section
      id="shop"
      aria-labelledby="catalog-heading"
      className="py-16 sm:py-24 bg-canvas border-b border-stone"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate mb-2">
              Curated Wardrobe
            </p>
            <h2
              id="catalog-heading"
              className="font-serif text-3xl sm:text-4xl text-ink font-normal"
            >
              The Collection
            </h2>
          </div>

          {/* Live Search Input */}
          <div className="relative w-full md:w-80">
            <Search
              className="w-4 h-4 text-slate absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search linen, merino, coat..."
              aria-label="Search garments by name, fabric, or style"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-surface border border-stone rounded-full text-ink placeholder:text-slate focus:bg-canvas focus:border-ink transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate hover:text-ink"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 border-b border-stone"
          role="tablist"
          aria-label="Product categories"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-sm whitespace-nowrap rounded-full transition-all duration-300 ease-out ${
                  active
                    ? 'bg-ink text-canvas font-medium'
                    : 'bg-surface text-slate hover:text-ink border border-stone'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Secondary Filter & Sort Bar */}
        <div className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Tag Pills + Size Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs text-slate mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Filter:</span>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by tag">
              {TAG_FILTERS.map((tag) => {
                const active = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedTag(tag)}
                    aria-pressed={active}
                    className={`px-3 py-1 text-xs rounded-full border transition-all duration-200 ${
                      active
                        ? 'bg-ink text-canvas border-ink'
                        : 'bg-canvas text-slate border-stone hover:border-ink/50 hover:text-ink'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            <span className="hidden sm:inline-block h-4 w-px bg-stone mx-1" aria-hidden="true" />

            <div className="flex items-center gap-1.5" role="group" aria-label="Filter by size">
              <span className="text-xs text-slate mr-1">Size:</span>
              {SIZE_FILTERS.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={active}
                    className={`px-2.5 py-1 text-xs rounded-full border transition-all duration-200 ${
                      active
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

          {/* Count & Sort */}
          <div className="flex items-center justify-between lg:justify-end gap-4">
            <span className="text-xs text-slate">
              Showing {filteredProducts.length} of {PRODUCTS.length} pieces
            </span>
            <label className="inline-flex items-center gap-2 text-xs text-slate">
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="bg-surface border border-stone rounded-full px-3 py-1.5 text-xs text-ink focus:border-ink"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
                onAddToBag={onAddToBag}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 py-16 px-6 text-center bg-surface border border-stone rounded-xl">
            <p className="font-serif text-2xl text-ink mb-2">
              No garments match your current selection
            </p>
            <p className="text-sm text-slate max-w-md mx-auto mb-6">
              Try clearing your search term or resetting the category, tag, and size filters.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="px-6 py-2.5 text-sm font-medium bg-ink text-canvas rounded-full hover:bg-ink-hover transition-colors"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
