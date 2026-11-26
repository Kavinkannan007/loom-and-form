import React, { useState } from 'react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Garment preview'}
        className={`flex flex-col items-center justify-center bg-surface text-slate border border-stone/60 select-none ${className}`}
      >
        <span className="font-serif text-xl tracking-wide text-ink/70">L&amp;F</span>
        {fallbackLabel && (
          <span className="mt-1 px-4 text-center text-[11px] uppercase tracking-[0.18em] text-slate">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      {...rest}
    />
  );
};
