import React from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

interface PromoBarProps {
  visible: boolean;
  onDismiss: () => void;
}

export const PromoBar: React.FC<PromoBarProps> = ({ visible, onDismiss }) => {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Portfolio demo notice"
      className="bg-ink text-canvas text-xs py-2 px-4 sm:px-6 border-b border-ink-hover"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="tracking-wide text-canvas/90">
            {STORE_INFO.demoBannerText}
          </span>
          <a
            href={STORE_INFO.portfolioUrl}
            className="inline-flex items-center gap-1 underline underline-offset-4 text-canvas hover:text-canvas/80 transition-colors"
          >
            Back to Portfolio
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss demo notice"
          className="p-1 text-canvas/70 hover:text-canvas transition-colors rounded-full"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
