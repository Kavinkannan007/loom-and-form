import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { STORE_INFO } from '../data/storeData';
import { CartItem, OrderReceipt } from '../types/cart';
import { formatINR } from '../utils/format';
import { SafeImage } from './SafeImage';

interface BagDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  recentOrder: OrderReceipt | null;
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCompleteOrder: (receipt: OrderReceipt) => void;
  onClearReceipt: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  isOpen,
  items,
  recentOrder,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCompleteOrder,
  onClearReceipt,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    email?: string;
    address?: string;
  }>({});

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const promoDetails = appliedPromo
    ? STORE_INFO.promoCodes[appliedPromo]
    : undefined;
  const discount = promoDetails ? Math.round(subtotal * promoDetails.discountRate) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const freeShippingRemaining = Math.max(
    0,
    STORE_INFO.freeShippingThreshold - afterDiscount
  );
  const shippingProgress = Math.min(
    100,
    Math.round((afterDiscount / STORE_INFO.freeShippingThreshold) * 100)
  );
  const shippingCost =
    items.length === 0 || freeShippingRemaining === 0 ? 0 : 149;
  const total = afterDiscount + shippingCost;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoError('Enter a promo code (try WELCOME10).');
      return;
    }
    if (!STORE_INFO.promoCodes[code]) {
      setPromoError('Invalid code. Try WELCOME10 for 10% off.');
      return;
    }
    setAppliedPromo(code);
    setPromoError('');
    setPromoInput('');
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { name?: string; email?: string; address?: string } = {};

    if (!customerName.trim() || customerName.trim().length < 2) {
      errors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!shippingAddress.trim() || shippingAddress.trim().length < 8) {
      errors.address = 'Please enter a complete shipping address.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const orderNum = `#LF-${Math.floor(1000 + Math.random() * 9000)}`;
    const receipt: OrderReceipt = {
      orderNumber: orderNum,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      shippingAddress: shippingAddress.trim(),
      items: [...items],
      subtotal,
      discount,
      promoCode: appliedPromo,
      shippingCost,
      total,
      placedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setFormErrors({});
    setCustomerName('');
    setCustomerEmail('');
    setShippingAddress('');
    setAppliedPromo(null);
    onCompleteOrder(receipt);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-canvas border-l border-stone shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-stone flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-ink" aria-hidden="true" />
            <h2 className="font-serif text-2xl text-ink font-normal">
              Shopping Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="p-2 text-slate hover:text-ink rounded-full hover:bg-surface transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {recentOrder && items.length === 0 ? (
            /* Order Confirmed Receipt */
            <div className="p-6 bg-surface border border-stone rounded-xl space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-forest shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-forest font-medium">
                    Order Confirmed
                  </p>
                  <h3 className="font-serif text-2xl text-ink mt-0.5">
                    Thank you, {recentOrder.customerName}
                  </h3>
                  <p className="text-xs text-slate mt-1">
                    Order <span className="font-semibold text-ink">{recentOrder.orderNumber}</span> ·{' '}
                    {recentOrder.placedAt}
                  </p>
                </div>
              </div>

              <div className="text-xs text-slate space-y-1 border-t border-b border-stone py-3">
                <p>
                  Confirmation sent to{' '}
                  <span className="text-ink font-medium">{recentOrder.customerEmail}</span>
                </p>
                <p>
                  Shipping to:{' '}
                  <span className="text-ink font-medium">{recentOrder.shippingAddress}</span>
                </p>
              </div>

              <div className="space-y-2">
                {recentOrder.items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="text-ink">
                      {item.quantity} × {item.name} ({item.size}, {item.colorName})
                    </span>
                    <span className="font-medium text-ink">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-stone space-y-1 text-xs">
                {recentOrder.discount > 0 && (
                  <div className="flex justify-between text-forest">
                    <span>Promo ({recentOrder.promoCode})</span>
                    <span>-{formatINR(recentOrder.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate">
                  <span>Shipping</span>
                  <span>
                    {recentOrder.shippingCost === 0
                      ? 'Complimentary'
                      : formatINR(recentOrder.shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-ink pt-1">
                  <span>Total Paid (Demo)</span>
                  <span>{formatINR(recentOrder.total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClearReceipt();
                  onClose();
                }}
                className="w-full py-2.5 px-4 text-xs font-medium bg-ink text-canvas rounded-full hover:bg-ink-hover transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            /* Empty Bag State */
            <div className="py-16 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-surface border border-stone flex items-center justify-center text-slate">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-serif text-2xl text-ink">Your bag is empty</p>
                <p className="text-sm text-slate mt-1">
                  Explore our small-batch linen, organic cotton, and merino essentials.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-sm font-medium bg-ink text-canvas rounded-full hover:bg-ink-hover transition-colors"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <>
              {/* Free Shipping Progress Bar */}
              <div className="p-3.5 bg-surface border border-stone rounded-lg space-y-2">
                <p className="text-xs text-ink">
                  {freeShippingRemaining === 0 ? (
                    <span className="font-medium text-forest">
                      You&apos;ve unlocked complimentary express shipping.
                    </span>
                  ) : (
                    <>
                      Add <span className="font-semibold">{formatINR(freeShippingRemaining)}</span> more for
                      complimentary express shipping
                    </>
                  )}
                </p>
                <div className="h-1.5 w-full bg-stone rounded-full overflow-hidden">
                  <div
                    className="h-full bg-ink transition-all duration-300 ease-out"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-stone">
                {items.map((item) => (
                  <li key={item.key} className="py-4 flex gap-4">
                    <div className="w-20 h-24 shrink-0 rounded-lg overflow-hidden border border-stone bg-surface">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fallbackLabel={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-medium text-ink truncate">
                            {item.name}
                          </h3>
                          <span className="text-sm font-medium text-ink">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-xs text-slate">
                          <span
                            className="inline-block w-2.5 h-2.5 rounded-full border border-stone"
                            style={{ backgroundColor: item.colorHex }}
                          />
                          <span>{item.colorName}</span>
                          <span>·</span>
                          <span>Size {item.size}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-stone rounded-full bg-surface">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="p-1.5 text-ink hover:text-slate transition-colors"
                          >
                            <Minus className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <span className="px-2.5 text-xs font-medium text-ink">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="p-1.5 text-ink hover:text-slate transition-colors"
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 text-slate hover:text-ink transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag
                      className="w-3.5 h-3.5 text-slate absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (e.g. WELCOME10)"
                      aria-label="Promo code"
                      className="w-full pl-8 pr-3 py-2 text-xs bg-surface border border-stone rounded-full text-ink placeholder:text-slate focus:bg-canvas focus:border-ink"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-medium bg-surface text-ink border border-stone rounded-full hover:border-ink transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="text-xs text-amber">{promoError}</p>
                )}
                {appliedPromo && promoDetails && (
                  <div className="flex items-center justify-between text-xs text-forest bg-surface px-3 py-1.5 rounded-lg border border-forest/25">
                    <span>
                      {appliedPromo} applied ({promoDetails.label})
                    </span>
                    <button
                      type="button"
                      onClick={() => setAppliedPromo(null)}
                      className="underline hover:no-underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </form>

              {/* Totals Summary */}
              <div className="p-4 bg-surface border border-stone rounded-xl space-y-2 text-xs">
                <div className="flex justify-between text-slate">
                  <span>Subtotal</span>
                  <span className="text-ink">{formatINR(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-forest">
                    <span>Discount ({appliedPromo})</span>
                    <span>-{formatINR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate">
                  <span>Express Shipping</span>
                  <span className="text-ink">
                    {shippingCost === 0 ? 'Complimentary' : formatINR(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-ink pt-2 border-t border-stone">
                  <span>Total</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>

              {/* Simulated Express Checkout Form */}
              <form
                onSubmit={handleCheckoutSubmit}
                noValidate
                className="space-y-3 pt-2 border-t border-stone"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-slate font-medium">
                  Express Demo Checkout
                </p>

                <div>
                  <label className="block text-xs text-ink mb-1" htmlFor="checkout-name">
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ananya Krishnan"
                    className="w-full px-3.5 py-2 text-sm bg-surface border border-stone rounded-lg text-ink placeholder:text-slate focus:bg-canvas focus:border-ink"
                  />
                  {formErrors.name && (
                    <p className="text-xs text-amber mt-1">{formErrors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs text-ink mb-1" htmlFor="checkout-email">
                    Email Address
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="ananya@example.com"
                    className="w-full px-3.5 py-2 text-sm bg-surface border border-stone rounded-lg text-ink placeholder:text-slate focus:bg-canvas focus:border-ink"
                  />
                  {formErrors.email && (
                    <p className="text-xs text-amber mt-1">{formErrors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs text-ink mb-1" htmlFor="checkout-address">
                    Shipping Address
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="42 Diwan Bahadur Road, RS Puram, Coimbatore 641002"
                    className="w-full px-3.5 py-2 text-sm bg-surface border border-stone rounded-lg text-ink placeholder:text-slate focus:bg-canvas focus:border-ink"
                  />
                  {formErrors.address && (
                    <p className="text-xs text-amber mt-1">{formErrors.address}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-medium bg-ink text-canvas rounded-full hover:bg-ink-hover transition-all duration-300 ease-out"
                >
                  Place Demo Order · {formatINR(total)}
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  );
};
