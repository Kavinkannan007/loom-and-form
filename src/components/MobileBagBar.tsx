import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { formatINR } from '../utils/format';

interface MobileBagBarProps {
  itemCount: number;
  subtotal: number;
  onOpenBag: () => void;
}

export const MobileBagBar: React.FC<MobileBagBarProps> = ({
  itemCount,
  subtotal,
  onOpenBag,
}) => {
  if (itemCount === 0) return null;

  return (
    <div className="md:hidden fixed bottom-4 left-4 right-4 z-30">
      <button
        type="button"
        onClick={onOpenBag}
        className="w-full py-3.5 px-5 bg-ink text-canvas rounded-full shadow-lg flex items-center justify-between text-sm font-medium hover:bg-ink-hover transition-colors"
      >
        <span className="inline-flex items-center gap-2">
          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          View Bag ({itemCount})
        </span>
        <span>{formatINR(subtotal)}</span>
      </button>
    </div>
  );
};
