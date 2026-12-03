import React, { useState } from 'react';
import { Leaf } from 'lucide-react';

/**
 * SmartImage: lazy loading, smooth blur-up placeholder, object-cover,
 * and automatic fallback to an Oat Sand surface with a Leaf icon on error.
 */
export default function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
  aspectRatio,
}) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-oat ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {/* Blur-up Oat Sand shimmer while loading */}
      {!loaded && !hasError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-oat flex items-center justify-center"
        >
          <div className="w-8 h-8 rounded-full border border-pine/15 flex items-center justify-center">
            <Leaf className="w-4 h-4 text-leaf/50 animate-pulse" />
          </div>
        </div>
      )}

      {hasError ? (
        <div
          role="img"
          aria-label={alt || 'Food manufacturing image placeholder'}
          className="absolute inset-0 bg-oat flex flex-col items-center justify-center gap-2 p-4 text-center"
        >
          <div className="w-12 h-12 rounded-full bg-cream/80 border border-pine/15 flex items-center justify-center">
            <Leaf className="w-6 h-6 text-leaf" />
          </div>
          <span className="text-xs font-medium tracking-wide uppercase text-soil-muted/80 max-w-[180px]">
            DAN Agro Visual
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-all duration-700 ease-out ${
            loaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-105 blur-md'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
