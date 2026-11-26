import React, { useEffect, useRef, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { BrandPillars } from './components/BrandPillars';
import { CatalogSection } from './components/CatalogSection';
import { CraftSection } from './components/CraftSection';
import { FooterSection } from './components/FooterSection';
import { Hero } from './components/Hero';
import { InquirySection } from './components/InquirySection';
import { LookbookSection } from './components/LookbookSection';
import { MobileBagBar } from './components/MobileBagBar';
import { Navbar } from './components/Navbar';
import { QuickViewModal } from './components/QuickViewModal';
import { ReviewsSection } from './components/ReviewsSection';
import { ColorVariant, Product, SizeOption } from './data/storeData';
import { CartItem, OrderReceipt } from './types/cart';

const CART_STORAGE_KEY = 'loom_form_cart_v1';
const ORDER_STORAGE_KEY = 'loom_form_recent_order_v1';

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadStoredOrder(): OrderReceipt | null {
  try {
    const raw = window.localStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as OrderReceipt;
  } catch {
    return null;
  }
}

export const App: React.FC = () => {
  const [bagOpen, setBagOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadStoredCart);
  const [recentOrder, setRecentOrder] = useState<OrderReceipt | null>(
    loadStoredOrder
  );

  const [quickViewState, setQuickViewState] = useState<{
    product: Product | null;
    color?: ColorVariant;
    size?: SizeOption;
  }>({ product: null });

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      if (recentOrder) {
        window.localStorage.setItem(
          ORDER_STORAGE_KEY,
          JSON.stringify(recentOrder)
        );
      } else {
        window.localStorage.removeItem(ORDER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [recentOrder]);

  const handleAddToBag = (
    product: Product,
    color: ColorVariant,
    size: SizeOption
  ) => {
    const key = `${product.id}__${color.name}__${size}`;
    setRecentOrder(null);
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          colorName: color.name,
          colorHex: color.hex,
          size,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleCompleteOrder = (receipt: OrderReceipt) => {
    setRecentOrder(receipt);
    setCartItems([]);
  };

  const handleFocusSearch = () => {
    const shopSection = document.getElementById('shop');
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth' });
    }
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 350);
  };

  const bagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const bagSubtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onFocusSearch={handleFocusSearch}
      />

      <main className="flex-1">
        <Hero />
        <BrandPillars />
        <CatalogSection
          searchInputRef={searchInputRef}
          onQuickView={(product, color, size) =>
            setQuickViewState({ product, color, size })
          }
          onAddToBag={handleAddToBag}
        />
        <CraftSection />
        <LookbookSection
          onSelectProduct={(product) => setQuickViewState({ product })}
        />
        <ReviewsSection />
        <InquirySection />
      </main>

      <FooterSection />

      <MobileBagBar
        itemCount={bagCount}
        subtotal={bagSubtotal}
        onOpenBag={() => setBagOpen(true)}
      />

      <QuickViewModal
        product={quickViewState.product}
        initialColor={quickViewState.color}
        initialSize={quickViewState.size}
        onClose={() => setQuickViewState({ product: null })}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        isOpen={bagOpen}
        items={cartItems}
        recentOrder={recentOrder}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCompleteOrder={handleCompleteOrder}
        onClearReceipt={() => setRecentOrder(null)}
      />
    </div>
  );
};

export default App;
